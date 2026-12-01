export function OpenStackLabDiagram() {
  return (
    <figure className="mt-4 rounded-[3px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5">
      <div className="mb-2.5 flex items-baseline justify-between gap-4">
        <figcaption className="text-[13px] font-medium text-[var(--text-muted)]">
          Simplified overview
        </figcaption>
      </div>

      <svg
        viewBox="0 0 540 256"
        role="img"
        aria-labelledby="openstack-diagram-title openstack-diagram-desc"
        className="block h-auto w-full max-w-[540px]"
      >
        <title id="openstack-diagram-title">Simplified overview of my OpenStack lab</title>
        <desc id="openstack-diagram-desc">
          Separate labelled groups showing three node roles (Deployment, Control-plane, Compute),
          three separate networks (API, Storage, Overlay), and notes for Virtual IP and NetBird
          connectivity.
        </desc>

        {/* Group 1: Node roles */}
        <text
          x="8"
          y="20"
          fill="var(--text-muted)"
          fontSize="13.5"
          fontWeight="500"
          fontFamily="Source Serif 4, Georgia, serif"
        >
          Node roles
        </text>
        <g>
          <rect
            x="8"
            y="30"
            width="164"
            height="42"
            rx="3"
            fill="var(--bg-subtle)"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
          <text
            x="90"
            y="56"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontSize="15"
            fontWeight="500"
            fontFamily="Source Serif 4, Georgia, serif"
          >
            Deployment
          </text>

          <rect
            x="188"
            y="30"
            width="164"
            height="42"
            rx="3"
            fill="var(--bg-subtle)"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
          <text
            x="270"
            y="56"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontSize="15"
            fontWeight="500"
            fontFamily="Source Serif 4, Georgia, serif"
          >
            Control-plane
          </text>

          <rect
            x="368"
            y="30"
            width="164"
            height="42"
            rx="3"
            fill="var(--bg-subtle)"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
          <text
            x="450"
            y="56"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontSize="15"
            fontWeight="500"
            fontFamily="Source Serif 4, Georgia, serif"
          >
            Compute
          </text>
        </g>

        {/* Group 2: Separate networks */}
        <text
          x="8"
          y="104"
          fill="var(--text-muted)"
          fontSize="13.5"
          fontWeight="500"
          fontFamily="Source Serif 4, Georgia, serif"
        >
          Separate networks
        </text>
        <g>
          <rect
            x="8"
            y="114"
            width="164"
            height="42"
            rx="3"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
          <text
            x="90"
            y="140"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontSize="15"
            fontFamily="Source Serif 4, Georgia, serif"
          >
            API
          </text>

          <rect
            x="188"
            y="114"
            width="164"
            height="42"
            rx="3"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
          <text
            x="270"
            y="140"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontSize="15"
            fontFamily="Source Serif 4, Georgia, serif"
          >
            Storage
          </text>

          <rect
            x="368"
            y="114"
            width="164"
            height="42"
            rx="3"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
          <text
            x="450"
            y="140"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontSize="15"
            fontFamily="Source Serif 4, Georgia, serif"
          >
            Overlay
          </text>
        </g>

        {/* Group 3: Notes */}
        <text
          x="8"
          y="188"
          fill="var(--text-muted)"
          fontSize="13.5"
          fontWeight="500"
          fontFamily="Source Serif 4, Georgia, serif"
        >
          Notes
        </text>
        <g>
          <rect
            x="8"
            y="198"
            width="254"
            height="40"
            rx="3"
            fill="var(--bg-canvas)"
            stroke="var(--border-hairline)"
            strokeWidth="1"
          />
          <text
            x="135"
            y="223"
            textAnchor="middle"
            fill="var(--text-secondary)"
            fontSize="14.5"
            fontFamily="Source Serif 4, Georgia, serif"
          >
            Virtual IP
          </text>

          <rect
            x="278"
            y="198"
            width="254"
            height="40"
            rx="3"
            fill="var(--bg-canvas)"
            stroke="var(--border-hairline)"
            strokeWidth="1"
          />
          <text
            x="405"
            y="223"
            textAnchor="middle"
            fill="var(--text-secondary)"
            fontSize="14.5"
            fontFamily="Source Serif 4, Georgia, serif"
          >
            NetBird connectivity
          </text>
        </g>
      </svg>

      <p className="sr-only">
        Node roles: Deployment, Control-plane, Compute. Separate networks: API, Storage, Overlay.
        Notes: Virtual IP and NetBird connectivity.
      </p>
    </figure>
  );
}
