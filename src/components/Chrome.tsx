import { useMemo, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { KIND_LABELS, shortNameOf } from '../config';
import { usePortal } from '../lib/portal-context';
import { date } from '../lib/format';
import { FACEBOOK_URL, NATIONAL_URL, SOURCE_CODE_URL } from '../lib/links';

const BETTERGOV_LOGO = '/brand/bettergov-horizontal-primary.png';

/** Public-domain Natural Earth coastline of Siquijor Island, used as a faint masthead contour. */
const SIQUIJOR_COASTLINE =
  'M100.77,69.45 102.40,69.63 106.78,72.25 109.64,75.31 107.07,76.76 102.70,82.95 100.77,84.55 97.76,85.09 87.11,84.55 84.42,84.94 82.47,86.14 81.34,88.11 80.90,90.84 79.69,93.91 76.91,94.00 70.79,92.07 63.84,91.92 57.33,90.81 51.06,88.14 21.37,66.95 18.36,61.93 19.60,57.65 28.82,49.11 35.21,52.94 43.67,51.63 52.42,46.95 63.25,37.70 66.08,36.17 67.86,33.70 68.51,27.77 70.40,23.72 74.96,22.00 80.46,22.10 85.31,23.77 88.71,28.80 93.94,39.90 96.96,42.04 102.90,44.32 101.69,49.35 97.85,54.38 95.60,56.69 95.48,60.88 96.60,63.71 100.77,69.45Z';

const NAV = [
  { to: '/', hash: '', label: '2027 projects' },
  { to: '/', hash: '#offices', label: 'Offices and districts' },
  { to: '/gaa', hash: '', label: 'Budgets 2020–2026' },
  { to: '/about', hash: '', label: 'About the data' },
];

export function Masthead() {
  const { config, client } = usePortal();
  const { pathname, hash } = useLocation();
  const today = useMemo(
    () => new Date().toLocaleDateString('en-PH', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }),
    [],
  );
  return (
    <>
      <header className="masthead">
        <div className="masthead-top">
          <div className="page masthead-top-inner">
            <span className="masthead-date">{today}</span>
            <span className="masthead-links">
              {config.operator.url && (
                <a href={config.operator.url} className="masthead-parent" target="_blank" rel="noopener">
                  {config.operator.name} <span aria-hidden="true">↗</span>
                </a>
              )}
              <a href={NATIONAL_URL} target="_blank" rel="noopener">
                National picture <span aria-hidden="true">↗</span>
              </a>
              <a href={`${client.base}/docs`} target="_blank" rel="noopener">
                Budget API <span aria-hidden="true">↗</span>
              </a>
              <a href={SOURCE_CODE_URL} target="_blank" rel="noopener">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </span>
          </div>
        </div>
        <div className="masthead-main-wrap">
          {config.id === 'siquijor' && (
            <svg className="masthead-contour" viewBox="14 18 100 80" fill="none" aria-hidden="true">
              <path d={SIQUIJOR_COASTLINE} fill="currentColor" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
            </svg>
          )}
          <div className="page masthead-main">
            <Link to="/" className="masthead-title">
              {config.logo && <img src={config.logo} alt="" className="masthead-logo" width="50" height="50" />}
              <span>
                <span className="masthead-kicker">
                  Budget {config.operator.name} <span aria-hidden="true">·</span> {KIND_LABELS[config.kind]} 2020–2027
                </span>
                <span className="masthead-name">{config.name}</span>
              </span>
            </Link>
            <a className="masthead-with" href="https://bettergov.ph" target="_blank" rel="noopener">
              <span className="label">Data from</span>
              <img src={BETTERGOV_LOGO} alt="BetterGov.ph" width="128" height="28" />
            </a>
          </div>
        </div>
      </header>
      <nav className="subnav" aria-label="Sections">
        <div className="page subnav-inner">
          {NAV.map((n) => {
            const active = pathname === n.to && (n.hash ? hash === n.hash : hash !== '#offices');
            return (
              <Link
                key={n.label}
                to={{ pathname: n.to, hash: n.hash }}
                className={active ? 'active' : undefined}
                aria-current={active ? 'page' : undefined}
                // "Projects" from further down the same page goes back to the top.
                onClick={() => !n.hash && pathname === n.to && window.scrollTo(0, 0)}
              >
                {n.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}

export function Footer() {
  const { config, scope, client } = usePortal();
  const meta = scope.status === 'ready' ? scope.value.meta : null;
  return (
    <footer className="footer">
      <div className="page footer-inner">
        <p className="footer-source">
          Source: NEP FY 2027 and House Bill 10858 · via the BetterGov.ph Budget API
          {meta && <> · data built {date(meta.built_at)}</>}
        </p>
        {meta && <p className="footer-notice">{meta.notice}</p>}
        <ul className="footer-links">
          <li>
            <span className="label">Budget {config.operator.name}</span>
            <span>
              {shortNameOf(config)}, run by{' '}
              {config.operator.url ? (
                <a href={config.operator.url} target="_blank" rel="noopener">{config.operator.name}</a>
              ) : (
                config.operator.name
              )}
              {' · '}
              <a href={FACEBOOK_URL} target="_blank" rel="noopener">Facebook ↗</a>
              {config.operator.email && (
                <> · <a href={`mailto:${config.operator.email}`}>{config.operator.email}</a></>
              )}
            </span>
          </li>
          <li>
            <span className="label">Every project, nationwide</span>
            <a href={NATIONAL_URL} target="_blank" rel="noopener">budget.bettergov.ph ↗</a>
          </li>
          <li>
            <span className="label">Data</span>
            <a href={`${client.base}/docs`} target="_blank" rel="noopener">Budget API and MCP ↗</a>
          </li>
          <li>
            <span className="label">Source code</span>
            <a href={SOURCE_CODE_URL} target="_blank" rel="noopener">BetterSiquijor/transparency-portal ↗</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export function PageHead({ eyebrow, title, children }: { eyebrow: ReactNode; title: ReactNode; children?: ReactNode }) {
  return (
    <div className="page-head">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {children && <div className="lede">{children}</div>}
    </div>
  );
}
