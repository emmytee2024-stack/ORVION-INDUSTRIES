import { Link } from 'react-router-dom';
import { ROUTES } from '../config/siteLinks';

function Brand({ compact = false }) {
  return (
    <Link className={`brand${compact ? ' brand-compact' : ''}`} to={ROUTES.home} aria-label="ORVION Industries home">
      <img className="brand-symbol" src="/orvion-mark.svg" alt="" aria-hidden="true" />
      <span className="brand-copy">
        <span className="brand-name">ORVION</span>
        {!compact && <span className="brand-descriptor">INDUSTRIES</span>}
      </span>
    </Link>
  );
}

export default Brand;
