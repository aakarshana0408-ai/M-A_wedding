import { readFileSync, writeFileSync, statSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import { resolve } from 'node:path'

const source = 'C:/Users/Aakarshana/Downloads/vidssave.com Endhayya Saami (Violin Cover) 240P.mp4'
const target = resolve('public/audio/wedding-music.mp3')
const ffmpeg = process.env.FFMPEG_PATH || 'ffmpeg'
const hash = path => createHash('sha256').update(readFileSync(path)).digest('hex')
const sourceHashBefore = hash(source)
function decode(args) {
  const result = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', ...args, '-map', '0:a:0', '-vn', '-f', 'f32le', 'pipe:1'], { maxBuffer: 100 * 1024 * 1024 })
  if (result.status !== 0) throw new Error(result.stderr.toString())
  return result.stdout
}
const sampleRate = 44100
const channels = 2
const original = decode(['-i', source])
const unfadedTrim = decode(['-ss', '9.000', '-i', source])
const expected = decode(['-ss', '9.000', '-i', source, '-af', 'afade=t=in:st=0:d=0.5'])
const encoded = decode(['-i', target])
const seconds = pcm => pcm.length / (sampleRate * channels * 4)
function rms(pcm, start = 0, duration = seconds(pcm)) {
  const begin = Math.floor(start * sampleRate) * channels
  const end = Math.min(pcm.length / 4, Math.floor((start + duration) * sampleRate) * channels)
  let total = 0
  for (let i = begin; i < end; i++) total += pcm.readFloatLE(i * 4) ** 2
  return Math.sqrt(total / (end - begin))
}
let peak = 0
let clippedSamples = 0
let errorPower = 0
let referencePower = 0
const commonSamples = Math.min(expected.length, encoded.length) / 4
for (let i = 0; i < encoded.length / 4; i++) {
  const value = Math.abs(encoded.readFloatLE(i * 4))
  peak = Math.max(peak, value)
  if (value >= 1) clippedSamples++
  if (i < commonSamples) {
    const ref = expected.readFloatLE(i * 4)
    errorPower += (encoded.readFloatLE(i * 4) - ref) ** 2
    referencePower += ref ** 2
  }
}
const mp3 = readFileSync(target)
const xingIndex = mp3.indexOf('Xing')
const infoIndex = mp3.indexOf('Info')
const xing = xingIndex >= 0 ? xingIndex : infoIndex
const xingFlags = xing >= 0 ? mp3.readUInt32BE(xing + 4) : 0
let extension = xing + 8
if (xingFlags & 1) extension += 4
if (xingFlags & 2) extension += 4
if (xingFlags & 4) extension += 100
if (xingFlags & 8) extension += 4
const delayPadding = mp3.readUIntBE(extension + 21, 3)
const result = {
  source: { path: source, bytes: statSync(source).size, sha256: sourceHashBefore, codec: 'AAC LC', sampleRateHz: sampleRate, channels, sourceBitrateBitsPerSecond: 128000, decodedSeconds: seconds(original) },
  output: { path: 'public/audio/wedding-music.mp3', bytes: mp3.length, sha256: hash(target), codec: 'MP3 / libmp3lame', encoderQuality: 'VBR q0', sampleRateHz: sampleRate, channels, decodedSeconds: seconds(encoded), averageBitrateBitsPerSecond: Math.round(mp3.length * 8 / seconds(encoded)), peakLinear: peak, peakDbFS: 20 * Math.log10(peak), clippedSamples, encoderTag: mp3.toString('ascii', extension, extension + 9), xingHeader: xing >= 0, xingOffset: xing, encoderDelaySamples: delayPadding >>> 12, encoderPaddingSamples: delayPadding & 0xfff },
  processing: { removedLeadingSeconds: 9, bakedFadeInSeconds: 0.5, gain: 'Unchanged; no normalization or gain processing', end: 'Original remainder preserved without end trim or composition changes', metadata: 'Source container metadata stripped; Xing/LAME gapless metadata retained', expectedDecodedSeconds: seconds(unfadedTrim), durationDifferenceSamples: (encoded.length - expected.length) / channels / 4, differenceFromOriginalMinusNineSeconds: seconds(encoded) - (seconds(original) - 9), encodingSignalToNoiseDb: 10 * Math.log10(referencePower / errorPower), fadeRmsRatioVersusUnfaded: [{ startSeconds: 0, windowSeconds: 0.05 }, { startSeconds: 0.1, windowSeconds: 0.05 }, { startSeconds: 0.25, windowSeconds: 0.05 }, { startSeconds: 0.45, windowSeconds: 0.05 }, { startSeconds: 0.5, windowSeconds: 0.05 }].map(window => ({ ...window, ratio: rms(encoded, window.startSeconds, window.windowSeconds) / rms(unfadedTrim, window.startSeconds, window.windowSeconds) })) },
  sourceUnchanged: sourceHashBefore === hash(source),
}
writeFileSync('artifacts/audio-processing.json', JSON.stringify(result, null, 2) + '\n')
console.log(JSON.stringify(result, null, 2))
if (!result.sourceUnchanged || result.processing.durationDifferenceSamples !== 0 || clippedSamples !== 0 || !result.output.xingHeader) process.exitCode = 1
