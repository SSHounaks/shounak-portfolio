import { cn } from '@/lib/utils';

export function LoopDiagram({ className }: { className?: string }) {
  return (
    <div className={cn('not-prose my-8 font-mono', className)}>
      <div className="overflow-hidden rounded-lg border border-zinc-800 bg-black/50">
        <div className="border-b border-zinc-900 px-4 py-2 text-[10px] uppercase tracking-widest text-zinc-500">
          <span className="text-emerald-400/70">//</span> double_loop
        </div>

        <div className="overflow-x-auto">
          <div className="px-4 py-4">
            <svg
              viewBox="0 0 640 1040"
              role="img"
              aria-labelledby="loop-diagram-title"
              className="mx-auto block h-auto w-full min-w-[600px] max-w-[640px]"
            >
              <title id="loop-diagram-title">
                Human and trigger inputs create a Jira ticket with current state and expected state.
                The ticket starts the outer agentic spec and acceptance testing loop. A human
                approval gate unlocks the inner agentic test driven development loop; rejection
                sends Shounak back to the Jira ticket with new requirements. Work clears CI and
                code-smell/quality gates before acceptance runs the frozen tests, with gate failures
                returning to the inner loop. A passing acceptance check hands off to a QA agentic bot
                loop, which runs end-to-end UI and functionality tests across daily-use customer
                personas, quarantines and reruns flaky tests, and stores video recordings, Playwright
                scripts, logs, traces, test reports, environment and commit SHA, and retention/privacy
                policy. Agentic QA pass sends the run to QA, who can inspect artifacts with the
                developer and adds the verified tag to the Jira ticket. QA failures return directly
                to the outer loop to fix the code or renegotiate the spec.
              </title>

              <defs>
                <marker
                  id="loop-arrow-zinc"
                  viewBox="0 0 8 8"
                  markerWidth="8"
                  markerHeight="8"
                  refX="7"
                  refY="4"
                  markerUnits="userSpaceOnUse"
                  orient="auto"
                >
                  <path
                    d="M1 1L7 4L1 7"
                    fill="none"
                    stroke="#52525b"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </marker>
                <marker
                  id="loop-arrow-blue"
                  viewBox="0 0 8 8"
                  markerWidth="8"
                  markerHeight="8"
                  refX="7"
                  refY="4"
                  markerUnits="userSpaceOnUse"
                  orient="auto"
                >
                  <path
                    d="M1 1L7 4L1 7"
                    fill="none"
                    stroke="#60a5fa"
                    strokeOpacity="0.8"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </marker>
                <marker
                  id="loop-arrow-emerald"
                  viewBox="0 0 8 8"
                  markerWidth="8"
                  markerHeight="8"
                  refX="7"
                  refY="4"
                  markerUnits="userSpaceOnUse"
                  orient="auto"
                >
                  <path
                    d="M1 1L7 4L1 7"
                    fill="none"
                    stroke="#34d399"
                    strokeOpacity="0.8"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </marker>
                <marker
                  id="loop-arrow-red"
                  viewBox="0 0 8 8"
                  markerWidth="8"
                  markerHeight="8"
                  refX="7"
                  refY="4"
                  markerUnits="userSpaceOnUse"
                  orient="auto"
                >
                  <path
                    d="M1 1L7 4L1 7"
                    fill="none"
                    stroke="#7a3a3a"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </marker>
              </defs>

              {/* triggers converging on Jira */}
              <g
                fill="none"
                stroke="#71717a"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {/* images */}
                <g transform="translate(140 22) scale(0.75)">
                  <rect x="1.5" y="2.5" width="13" height="11" rx="2" />
                  <circle cx="5.2" cy="6.2" r="1" fill="#71717a" stroke="none" />
                  <path d="M2.5 11.5l3.2-3 2.5 2.2 1.8-1.6 3.5 2.8" />
                </g>
                {/* jira ticket */}
                <g transform="translate(224 22) scale(0.75)">
                  <path d="M2 4.5h12v2a1.5 1.5 0 000 3v2H2v-2a1.5 1.5 0 000-3v-2z" />
                  <path d="M8 6v4" strokeDasharray="1.5 1.5" />
                </g>
                {/* cloudwatch logs */}
                <g transform="translate(352 22) scale(0.75)">
                  <path d="M4 2h5l3 3v9H4z" />
                  <path d="M9 2v3h3" />
                  <path d="M6 8h4M6 10.5h4" />
                </g>
                {/* alarms */}
                <g transform="translate(140 42) scale(0.75)">
                  <circle cx="8" cy="8.5" r="5" />
                  <path d="M8 5.5v3l2 1.5" />
                  <path d="M2.5 3.5l1.8-1.2M13.5 3.5l-1.8-1.2M4 13l-1 1M12 13l1 1" />
                </g>
                {/* sentry alerts */}
                <g transform="translate(224 42) scale(0.75)">
                  <path d="M8 2.2l6 11H2z" />
                  <path d="M8 6.2v3" />
                  <circle cx="8" cy="11.2" r="0.5" fill="#71717a" stroke="none" />
                </g>
                {/* dependabot alert */}
                <g transform="translate(352 42) scale(0.56)">
                  <path d="M12 5V3" />
                  <circle cx="12" cy="2.5" r="1" fill="#71717a" stroke="none" />
                  <rect x="5" y="7" width="14" height="10" rx="2" />
                  <path d="M5 11H3v3h2M19 11h2v3h-2" />
                  <circle cx="9.5" cy="12" r="1" fill="#71717a" stroke="none" />
                  <circle cx="14.5" cy="12" r="1" fill="#71717a" stroke="none" />
                  <path d="M9 15h6" />
                </g>
              </g>
              <g fontSize="10" fill="#a1a1aa">
                <text x="156" y="32">images</text>
                <text x="240" y="32">jira tickets</text>
                <text x="368" y="32">cloudwatch logs</text>
                <text x="156" y="52">alarms</text>
                <text x="240" y="52">sentry alerts</text>
                <text x="368" y="52">dependabot alerts</text>
              </g>
              <g stroke="#3f3f46" fill="none">
                <path d="M166 56V64M271 56V64M411 56V64M166 64H411" />
              </g>
              <line
                x1="304"
                y1="64"
                x2="304"
                y2="92"
                stroke="#52525b"
                markerEnd="url(#loop-arrow-zinc)"
              />

              {/* human input */}
              <g stroke="#a1a1aa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
                <circle cx="96" cy="98" r="5.5" />
                <path d="M84 120c2-7 6.5-10.5 12-10.5s10 3.5 12 10.5" />
              </g>
              <text x="96" y="136" textAnchor="middle" fontSize="10" fill="#a1a1aa">
                Shounak the Dev
              </text>
              <line
                x1="112"
                y1="116"
                x2="194"
                y2="116"
                stroke="#52525b"
                markerEnd="url(#loop-arrow-zinc)"
              />
              <text x="153" y="108" textAnchor="middle" fontSize="9.5" fill="#a1a1aa">
                requirement
              </text>

              {/* Jira ticket */}
              <rect x="194" y="92" width="220" height="48" rx="6" fill="#09090b" stroke="#27272a" />
              <text x="304" y="112" textAnchor="middle" fontSize="11" fill="#d4d4d8">
                jira ticket
              </text>
              <text x="304" y="128" textAnchor="middle" fontSize="9.5" fill="#71717a">
                <tspan fill="#a1a1aa">current state</tspan>
                <tspan fill="#52525b"> and </tspan>
                <tspan fill="#d4d4d8">expected state</tspan>
              </text>
              <line
                x1="304"
                y1="140"
                x2="304"
                y2="176"
                stroke="#52525b"
                markerEnd="url(#loop-arrow-zinc)"
              />

              {/* outer loop block */}
              <rect
                x="24"
                y="176"
                width="592"
                height="570"
                rx="10"
                fill="#fcd34d"
                fillOpacity="0.03"
                stroke="#fcd34d"
                strokeOpacity="0.28"
              />
              <text x="44" y="198" fontSize="11" fill="#fcd34d" fillOpacity="0.9">
                outer loop - spec + acceptance testing
              </text>
              <g
                transform="translate(578 184) scale(0.8333)"
                opacity="0.85"
                stroke="#fcd34d"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              >
                <path d="M12 5V3" />
                <circle cx="12" cy="2.5" r="1" fill="#fcd34d" stroke="none" />
                <rect x="5" y="7" width="14" height="10" rx="2" />
                <path d="M5 11H3v3h2M19 11h2v3h-2" />
                <circle cx="9.5" cy="12" r="1" fill="#fcd34d" stroke="none" />
                <circle cx="14.5" cy="12" r="1" fill="#fcd34d" stroke="none" />
                <path d="M9 15h6" />
              </g>

              {/* spec */}
              <rect x="84" y="212" width="440" height="50" rx="6" fill="#09090b" stroke="#27272a" />
              <text x="304" y="233" textAnchor="middle" fontSize="11" fill="#a1a1aa">
                <tspan fill="#f4f4f5" fontSize="12" fontWeight="700">
                  [spec]
                </tspan>
                <tspan dx="8">acceptance tests frozen</tspan>
              </text>
              <text x="304" y="249" textAnchor="middle" fontSize="9.5" fill="#a1a1aa">
                <tspan fill="#71717a">+ </tspan>mocks if UI change is required
                <tspan fill="#52525b"> · </tspan>
                <tspan fill="#71717a">+ </tspan>decision register (append only)
              </text>
              <line
                x1="304"
                y1="262"
                x2="304"
                y2="278"
                stroke="#52525b"
                markerEnd="url(#loop-arrow-zinc)"
              />

              {/* human approval gate */}
              <rect x="194" y="278" width="220" height="34" rx="6" fill="#09090b" stroke="#3f3f46" />
              <g
                transform="translate(248 288) scale(0.875)"
                stroke="#fcd34d"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              >
                <rect x="3" y="7" width="10" height="7" rx="1.5" />
                <path d="M5.5 7V5a2.5 2.5 0 015 0v2" />
                <circle cx="8" cy="10.5" r="0.8" fill="#fcd34d" stroke="none" />
              </g>
              <text x="270" y="300" fontSize="11" fill="#f4f4f5">
                human approval
              </text>

              {/* not approved: human updates Jira ticket */}
              <path
                d="M194 295H26Q16 295 16 285V122Q16 112 26 112H72"
                fill="none"
                stroke="#7a3a3a"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                markerEnd="url(#loop-arrow-red)"
              />
              <text x="120" y="289" textAnchor="middle" fontSize="9" fill="#f87171">
                not approved
              </text>

              {/* approved: implementation starts */}
              <line
                x1="304"
                y1="312"
                x2="304"
                y2="338"
                stroke="#52525b"
                markerEnd="url(#loop-arrow-zinc)"
              />
              <text x="316" y="329" fontSize="9" fill="#34d399">
                approved · implementation starts
              </text>

              {/* inner loop block */}
              <rect
                x="154"
                y="338"
                width="300"
                height="108"
                rx="8"
                fill="#c084fc"
                fillOpacity="0.05"
                stroke="#c084fc"
                strokeOpacity="0.32"
              />
              <text x="170" y="358" fontSize="10" fill="#d8b4fe" fillOpacity="0.9">
                inner loop - test driven development
              </text>
              <g
                transform="translate(420 346) scale(0.8333)"
                opacity="0.85"
                stroke="#c084fc"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              >
                <path d="M12 5V3" />
                <circle cx="12" cy="2.5" r="1" fill="#c084fc" stroke="none" />
                <rect x="5" y="7" width="14" height="10" rx="2" />
                <path d="M5 11H3v3h2M19 11h2v3h-2" />
                <circle cx="9.5" cy="12" r="1" fill="#c084fc" stroke="none" />
                <circle cx="14.5" cy="12" r="1" fill="#c084fc" stroke="none" />
                <path d="M9 15h6" />
              </g>

              {/* inner stages */}
              <g fontSize="11" fontWeight="700" textAnchor="middle">
                <rect x="170" y="376" width="52" height="30" rx="5" fill="#09090b" stroke="#27272a" />
                <text x="196" y="395" fill="#f87171">
                  [red]
                </text>

                <rect x="256" y="376" width="62" height="30" rx="5" fill="#09090b" stroke="#27272a" />
                <text x="287" y="395" fill="#34d399">
                  [green]
                </text>

                <rect x="352" y="376" width="88" height="30" rx="5" fill="#09090b" stroke="#27272a" />
                <text x="396" y="395" fill="#fcd34d">
                  [refactor]
                </text>
              </g>
              <g stroke="#52525b" fill="none">
                <line x1="226" y1="391" x2="252" y2="391" markerEnd="url(#loop-arrow-zinc)" />
                <line x1="322" y1="391" x2="348" y2="391" markerEnd="url(#loop-arrow-zinc)" />
                <path
                  d="M396 406V420Q396 426 390 426H202Q196 426 196 420V407"
                  markerEnd="url(#loop-arrow-zinc)"
                />
              </g>

              <line
                x1="304"
                y1="446"
                x2="304"
                y2="466"
                stroke="#52525b"
                markerEnd="url(#loop-arrow-zinc)"
              />

              {/* CI gate */}
              <rect x="154" y="466" width="300" height="30" rx="5" fill="#09090b" stroke="#27272a" />
              <text x="304" y="486" textAnchor="middle" fontSize="10.5" fill="#a1a1aa">
                <tspan fill="#f4f4f5" fontWeight="700">
                  [ci gate]
                </tspan>
                <tspan dx="8">build · lint · typecheck</tspan>
              </text>
              <line
                x1="304"
                y1="496"
                x2="304"
                y2="516"
                stroke="#52525b"
                markerEnd="url(#loop-arrow-zinc)"
              />

              {/* quality gate */}
              <rect x="154" y="516" width="300" height="30" rx="5" fill="#09090b" stroke="#27272a" />
              <text x="304" y="536" textAnchor="middle" fontSize="10.5" fill="#a1a1aa">
                <tspan fill="#f4f4f5" fontWeight="700">
                  [quality gate]
                </tspan>
                <tspan dx="8">code smells · coverage</tspan>
              </text>
              <line
                x1="304"
                y1="546"
                x2="304"
                y2="566"
                stroke="#52525b"
                markerEnd="url(#loop-arrow-zinc)"
              />

              {/* gate failures return to the inner loop */}
              <path
                d="M454 481H472Q480 481 480 473"
                fill="none"
                stroke="#7a3a3a"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M454 531H468Q480 531 480 519V448Q480 438 470 438H454"
                fill="none"
                stroke="#7a3a3a"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                markerEnd="url(#loop-arrow-red)"
              />
              <text x="490" y="510" fontSize="9" fill="#f87171">
                fail
              </text>

              {/* acceptance */}
              <rect x="84" y="566" width="440" height="38" rx="6" fill="#09090b" stroke="#27272a" />
              <text x="304" y="590" textAnchor="middle" fontSize="11" fill="#a1a1aa">
                <tspan fill="#f4f4f5" fontSize="12" fontWeight="700">
                  [acceptance]
                </tspan>
                <tspan dx="8">run frozen tests</tspan>
              </text>
              <line
                x1="304"
                y1="604"
                x2="304"
                y2="626"
                stroke="#52525b"
                markerEnd="url(#loop-arrow-zinc)"
              />

              {/* decision diamond */}
              <polygon points="304,626 454,674 304,722 154,674" fill="#09090b" stroke="#3f3f46" />
              <text x="304" y="678" textAnchor="middle" fontSize="10.5" fill="#d4d4d8">
                acceptance_test pass<tspan fill="#71717a">?</tspan>
              </text>

              {/* pass branch enters the QA agentic bot loop */}
              <line
                x1="304"
                y1="722"
                x2="304"
                y2="772"
                stroke="#52525b"
                markerEnd="url(#loop-arrow-zinc)"
              />
              <text x="316" y="760" fontSize="10" fill="#34d399">
                pass
              </text>

              {/* QA agentic bot loop */}
              <rect
                x="114"
                y="772"
                width="380"
                height="112"
                rx="8"
                fill="#7dd3fc"
                fillOpacity="0.04"
                stroke="#7dd3fc"
                strokeOpacity="0.3"
              />
              <text x="130" y="791" fontSize="10" fill="#7dd3fc" fillOpacity="0.95">
                qa-agentic-bot loop
              </text>
              <text x="130" y="805" fontSize="8.8" fill="#a1a1aa">
                runs e2e tests · ui + functionality work as expected
              </text>
              <g
                transform="translate(460 780) scale(0.8333)"
                opacity="0.85"
                stroke="#7dd3fc"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              >
                <path d="M12 5V3" />
                <circle cx="12" cy="2.5" r="1" fill="#7dd3fc" stroke="none" />
                <rect x="5" y="7" width="14" height="10" rx="2" />
                <path d="M5 11H3v3h2M19 11h2v3h-2" />
                <circle cx="9.5" cy="12" r="1" fill="#7dd3fc" stroke="none" />
                <circle cx="14.5" cy="12" r="1" fill="#7dd3fc" stroke="none" />
                <path d="M9 15h6" />
              </g>
              {[
                { cx: 193, label: 'daily user' },
                { cx: 267, label: 'power user' },
                { cx: 341, label: 'daily mobile' },
                { cx: 415, label: 'admin' },
              ].map(({ cx, label }) => (
                <g key={label}>
                  <g
                    transform={`translate(${cx - 10} 816) scale(0.8333)`}
                    opacity="0.85"
                    stroke="#7dd3fc"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  >
                    <path d="M12 5V3" />
                    <circle cx="12" cy="2.5" r="1" fill="#7dd3fc" stroke="none" />
                    <rect x="5" y="7" width="14" height="10" rx="2" />
                    <path d="M5 11H3v3h2M19 11h2v3h-2" />
                    <circle cx="9.5" cy="12" r="1" fill="#7dd3fc" stroke="none" />
                    <circle cx="14.5" cy="12" r="1" fill="#7dd3fc" stroke="none" />
                    <path d="M9 15h6" />
                  </g>
                  <text x={cx} y="851" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
                    {label}
                  </text>
                </g>
              ))}
              <text x="130" y="872" fontSize="8.2" fill="#a1a1aa">
                <tspan fill="#fcd34d">flaky</tspan> → quarantine + rerun
              </text>

              {/* QA stores artifacts in place of a result gate */}
              <line
                x1="304"
                y1="884"
                x2="304"
                y2="900"
                stroke="#52525b"
                markerEnd="url(#loop-arrow-zinc)"
              />
              <text x="312" y="895" fontSize="8.2" fill="#71717a">
                stores
              </text>

              {/* QA artifact bundle */}
              <rect x="148" y="900" width="344" height="116" rx="6" fill="#09090b" stroke="#27272a" />
              <text x="164" y="921" fontSize="9.2" fill="#a1a1aa">
                <tspan fill="#f4f4f5" fontWeight="700">
                  [artifacts]
                </tspan>
                <tspan dx="6">stored for QA + dev</tspan>
              </text>

              {/* video recording */}
              <g
                transform="translate(164 929)"
                fill="none"
                stroke="#7dd3fc"
                strokeOpacity="0.75"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="1" y="3" width="9" height="8" rx="1.5" />
                <path d="M10 5.5l3-1.5v6l-3-1.5" />
              </g>
              <text x="183" y="939" fontSize="8.8" fill="#a1a1aa">
                video recording
              </text>

              {/* logs */}
              <g
                transform="translate(164 951)"
                fill="none"
                stroke="#7dd3fc"
                strokeOpacity="0.75"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 1.5h6l2.5 2.5v8.5H3z" />
                <path d="M9 1.5V4h2.5" />
                <path d="M5 6.5h4M5 8.5h4M5 10.5h2.5" />
              </g>
              <text x="183" y="961" fontSize="8.8" fill="#a1a1aa">
                logs
              </text>

              {/* test report */}
              <g
                transform="translate(330 929)"
                fill="none"
                stroke="#34d399"
                strokeOpacity="0.85"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2.5" width="10" height="10.5" rx="1.5" />
                <path d="M5 2.5V1.5h4v1" />
                <path d="M4.5 7l1.3 1.3L8 6.2" />
                <path d="M8.5 9.2h2" />
              </g>
              <text x="349" y="939" fontSize="8.8" fill="#34d399">
                test report
              </text>

              {/* playwright scripts */}
              <g
                transform="translate(330 951)"
                fill="none"
                stroke="#7dd3fc"
                strokeOpacity="0.75"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4.5 3L1.5 7l3 4M9.5 3l3 4-3 4" />
                <path d="M8 2.5L6 11.5" />
              </g>
              <text x="349" y="961" fontSize="8.8" fill="#a1a1aa">
                playwright scripts
              </text>

              {/* traces */}
              <g
                transform="translate(164 973)"
                fill="none"
                stroke="#7dd3fc"
                strokeOpacity="0.75"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M1 8h2.2l1.4-4 2 8 1.6-5 .9 1H13" />
              </g>
              <text x="183" y="983" fontSize="8.8" fill="#a1a1aa">
                traces
              </text>

              {/* env + commit SHA */}
              <g
                transform="translate(330 973)"
                fill="none"
                stroke="#7dd3fc"
                strokeOpacity="0.75"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="7" cy="7" r="2" />
                <path d="M1 7h4M9 7h4" />
              </g>
              <text x="349" y="983" fontSize="8.8" fill="#a1a1aa">
                env + commit SHA
              </text>

              {/* retention / privacy policy */}
              <g
                transform="translate(164 995)"
                fill="none"
                stroke="#7dd3fc"
                strokeOpacity="0.75"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 1.5l4.5 1.7v3.6c0 2.7-1.8 4.6-4.5 5.7-2.7-1.1-4.5-3-4.5-5.7V3.2z" />
                <path d="M5.1 7.1l1.4 1.4 2.4-2.6" />
              </g>
              <text x="183" y="1005" fontSize="8.8" fill="#a1a1aa">
                retention / privacy policy
              </text>

              {/* green test report sends the bundle to QA */}
              <line
                x1="492"
                y1="936"
                x2="554"
                y2="936"
                stroke="#34d399"
                strokeOpacity="0.6"
                markerEnd="url(#loop-arrow-emerald)"
              />
              <text x="523" y="928" textAnchor="middle" fontSize="8.2" fill="#34d399">
                pass
              </text>
              <g
                stroke="#d4d4d8"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              >
                <circle cx="572" cy="918" r="4.5" />
                <path d="M562 937c2-5.6 5.5-8.5 10-8.5s8 2.9 10 8.5" />
              </g>
              <text x="572" y="951" textAnchor="middle" fontSize="8.5" fill="#d4d4d8">
                QA
              </text>

              {/* QA approval adds verified tag */}
              <path
                d="M592 936H616Q626 936 626 926V126Q626 116 616 116H414"
                fill="none"
                stroke="#34d399"
                strokeOpacity="0.6"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                markerEnd="url(#loop-arrow-emerald)"
              />
              <text x="520" y="108" textAnchor="middle" fontSize="9" fill="#34d399">
                added `verified` tag
              </text>

              {/* red fail line returns directly to the outer loop */}
              <path
                d="M148 936H100Q90 936 90 926V750"
                fill="none"
                stroke="#7a3a3a"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                markerEnd="url(#loop-arrow-red)"
              />
              <text x="120" y="929" textAnchor="middle" fontSize="7.8" fill="#f87171">
                fail
              </text>

              {/* developer can also interact with artifacts */}
              <path
                d="M148 996H18Q8 996 8 986V108Q8 98 18 98H82"
                fill="none"
                stroke="#60a5fa"
                strokeOpacity="0.55"
                strokeWidth="1.2"
                strokeDasharray="2.5 2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                markerEnd="url(#loop-arrow-blue)"
              />
              <text x="50" y="90" textAnchor="middle" fontSize="8.2" fill="#71717a">
                interacts
              </text>

              {/* smooth fail loop back to spec */}
              <path
                d="M454 674H574Q584 674 584 664V241Q584 231 574 231H524"
                fill="none"
                stroke="#7a3a3a"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                markerEnd="url(#loop-arrow-red)"
              />
              <text x="550" y="665" textAnchor="middle" fontSize="10" fill="#f87171">
                fail
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
