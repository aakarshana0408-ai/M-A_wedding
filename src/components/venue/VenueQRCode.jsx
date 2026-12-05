import { QRCodeSVG } from 'qrcode.react'
import './venue-qr.css'

export default function VenueQRCode({ url }) {
  return <a
    className="venue-qr"
    href={url}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Scan or Tap for Directions — open venue location in Google Maps"
  >
    <span className="venue-qr-square">
      <span className="venue-qr-inner">
        <QRCodeSVG
          className="venue-qr-code"
          value={url}
          size={178}
          level="M"
          marginSize={4}
          bgColor="#FFFFFF"
          fgColor="#000000"
          title="Google Maps location for SSKR Thirumana Mahal"
        />
      </span>
    </span>
    <span className="venue-qr-caption">Scan or Tap for Directions</span>
  </a>
}
