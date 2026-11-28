import type { ResearchFindings } from '../data/research'
import './ResearchResults.css'

export function ResearchResults({ findings }: { findings: ResearchFindings }) {
  const { context, highlight, summary, comparison, source } = findings
  const hasComparison = comparison && comparison.rows.length > 0

  return (
    <figure className="research-results">
      {(context || highlight || summary) && (
        <div className="research-results__summary">
          {context && <p className="research-results__context">{context}</p>}
          {(highlight || summary) && (
            <div className="research-results__finding">
              {highlight && (
                <p className="research-results__highlight">
                  <strong><span className="research-results__number">{highlight.value}</span> {highlight.label}</strong>
                  {highlight.description}
                </p>
              )}
              {summary && <p>{summary}</p>}
            </div>
          )}
        </div>
      )}

      {hasComparison && <div className="research-results__chart" aria-hidden="true">
        <div className="research-results__legend">
          <span><i className="research-results__key" />{comparison.beforeLabel}</span>
          <span><i className="research-results__key research-results__key--calibrated" />{comparison.afterLabel}</span>
        </div>

        <div className="research-results__comparisons">
          {comparison.rows.map(({ measure, before, after }) => (
            <div className="research-results__comparison" key={measure}>
              <p className="research-results__measure">{measure}</p>
              <div className="research-results__axis"><span>0%</span><span>50%</span><span>100%</span></div>
              <div className="research-results__bars">
                <div className="research-results__bar-row">
                  <span className="research-results__track">
                    <span className="research-results__bar" style={{ width: `${before}%` }} />
                  </span>
                  <strong>{before}%</strong>
                </div>
                <div className="research-results__bar-row">
                  <span className="research-results__track">
                    <span className="research-results__bar research-results__bar--calibrated" style={{ width: `${after}%` }} />
                  </span>
                  <strong>{after}%</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>}

      {hasComparison && <div className="research-results__table-region" role="region" aria-label={comparison.caption} tabIndex={0}>
        <table className="research-results__table">
          <caption>{comparison.caption}</caption>
          <thead>
            <tr>
              <th scope="col">Measure</th>
              <th scope="col">{comparison.beforeLabel}</th>
              <th scope="col">{comparison.afterLabel}</th>
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map(({ measure, before, after }) => (
              <tr key={measure}>
                <th scope="row">{measure}</th>
                <td>{before}%</td>
                <td>{after}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>}

      {source && (
        <figcaption className="research-results__source">
          {source.prefix}<a href={source.href}>{source.label}</a>{source.suffix}
          {source.note && <> {source.note}</>}
        </figcaption>
      )}
    </figure>
  )
}
