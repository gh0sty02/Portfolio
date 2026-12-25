import type { Diagram } from '@/lib/case-studies';

function DiagramBody({ diagram }: { diagram: Diagram }) {
  switch (diagram.type) {
    case 'flow':
      return (
        <ol className="flow">
          {diagram.steps.map((step) => (
            <li key={step.title}>
              <div className="box">
                <strong>{step.title}</strong>
                {step.text ? <span>{step.text}</span> : null}
              </div>
              {step.gate ? <p className="gate">{step.gate}</p> : null}
              {step.exit ? <p className="exit">{step.exit}</p> : null}
            </li>
          ))}
        </ol>
      );
    case 'compare':
      return (
        <div className="compare">
          {diagram.sides.map((side) => (
            <div className="box" key={side.title}>
              <strong>{side.title}</strong>
              <ul>
                {side.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="gate">{side.result}</p>
            </div>
          ))}
        </div>
      );
    case 'lanes':
      return (
        <>
          <div className="compare">
            {diagram.lanes.map((lane) => (
              <div key={lane.title}>
                <p className="lane-title">{lane.title}</p>
                <ol className="stack">
                  {lane.items.map((item) => (
                    <li className="box" key={item}>
                      {item}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <ol className="stack lane-end">
            {diagram.end.map((item) => (
              <li className="gate" key={item}>
                {item}
              </li>
            ))}
          </ol>
        </>
      );
    case 'sequence':
      return (
        <ol className="sequence">
          {diagram.events.map((event, index) => (
            <li
              className={event.blocked ? 'gate' : 'box'}
              key={event.text}
              style={
                {
                  '--actor': diagram.actors.indexOf(event.actor) + 1,
                  gridRow: index + 1,
                } as React.CSSProperties
              }
            >
              <strong>
                {index + 1}. {event.actor}
              </strong>
              <span>{event.text}</span>
            </li>
          ))}
        </ol>
      );
    case 'bars':
      return (
        <dl className="bars">
          {diagram.bars.map((bar) => (
            <div key={bar.label}>
              <dt>{bar.label}</dt>
              <dd>
                <span
                  className={bar.strong ? 'bar bar-strong' : 'bar'}
                  style={{ width: `${(bar.value / diagram.max) * 100}%` }}
                />
                <strong>{bar.text}</strong>
              </dd>
            </div>
          ))}
        </dl>
      );
  }
}

export function DiagramFigure({ diagram }: { diagram: Diagram }) {
  return (
    <figure className="figure across">
      <DiagramBody diagram={diagram} />
      <figcaption>{diagram.caption}</figcaption>
    </figure>
  );
}
