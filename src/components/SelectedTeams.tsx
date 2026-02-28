import React, { useEffect, useMemo, useRef, useState } from 'react';

interface TeamRow {
  serialNo: number;
  teamName: string;
  members: string;
}

const MASK_UNTIL = new Date('2026-03-01T00:00:00');

const parseCsvLine = (line: string): string[] => {
  const values: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    const next = line[i + 1];

    if (char === '"') {
      if (inQuotes && next === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (char === ',' && !inQuotes) {
      values.push(current.trim());
      current = '';
      continue;
    }

    current += char;
  }

  values.push(current.trim());
  return values;
};

const normalizeHeader = (value: string): string =>
  value.toLowerCase().replace(/[^a-z0-9]/g, '');

const escapeRegex = (value: string): string =>
  value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const highlightMatch = (text: string, query: string): React.ReactNode => {
  if (!query.trim()) {
    return text;
  }

  const safeQuery = escapeRegex(query.trim());
  const matcher = new RegExp(`(${safeQuery})`, 'ig');
  const parts = text.split(matcher);

  return parts.map((part, index) =>
    part.toLowerCase() === query.trim().toLowerCase() ? (
      <mark key={`${part}-${index}`} className="bg-[#FF66C4] px-0.5 text-black">
        {part}
      </mark>
    ) : (
      <React.Fragment key={`${part}-${index}`}>{part}</React.Fragment>
    )
  );
};

const SelectedTeams: React.FC = () => {
  const [teams, setTeams] = useState<TeamRow[]>([]);
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isMasked, setIsMasked] = useState(() => new Date() < MASK_UNTIL);
  const [ctfTriggered, setCtfTriggered] = useState(false);
  const tableRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const loadTeams = async () => {
      try {
        const response = await fetch('/Accepted_Teams.csv');
        if (!response.ok) {
          throw new Error('Unable to load accepted teams list.');
        }

        const csv = await response.text();
        const rows = csv.split(/\r?\n/).filter((line) => line.trim() !== '');
        if (rows.length === 0) {
          setTeams([]);
          return;
        }

        const headers = parseCsvLine(rows[0]).map(normalizeHeader);
        const teamIndex = headers.findIndex((h) =>
          ['teamname', 'team', 'name'].includes(h)
        );
        const membersIndex = headers.findIndex((h) =>
          ['members', 'teammembers', 'member', 'teammember'].includes(h)
        );

        if (teamIndex === -1 || membersIndex === -1) {
          throw new Error('CSV columns not recognized. Expected Team Name and Members.');
        }

        const parsedRows = rows
          .slice(1)
          .map(parseCsvLine)
          .filter((cols) => cols.length > Math.max(teamIndex, membersIndex))
          .map((cols, index) => ({
            serialNo: index + 1,
            teamName: cols[teamIndex],
            members: cols[membersIndex]
          }));

        setTeams(parsedRows);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load teams list.');
      } finally {
        setIsLoading(false);
      }
    };

    loadTeams();
  }, []);

  useEffect(() => {
    const remainingMs = MASK_UNTIL.getTime() - Date.now();

    if (remainingMs <= 0) {
      setIsMasked(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setIsMasked(false);
    }, remainingMs);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isMasked || !tableRef.current) {
      return;
    }

    const hasBypass = () => {
      const protectedNodes = tableRef.current?.querySelectorAll('[data-protected="1"]');
      if (!protectedNodes || protectedNodes.length === 0) {
        return false;
      }
      return Array.from(protectedNodes).some(
        (node) => !node.classList.contains('blur-[6px]')
      );
    };

    const observer = new MutationObserver(() => {
      if (hasBypass()) {
        setCtfTriggered(true);
      }
    });

    observer.observe(tableRef.current, {
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'style']
    });

    return () => observer.disconnect();
  }, [isMasked]);

  const filteredTeams = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) {
      return teams;
    }

    return teams.filter(
      (team) =>
        team.serialNo.toString().includes(q) ||
        team.teamName.toLowerCase().includes(q) ||
        team.members.toLowerCase().includes(q)
    );
  }, [search, teams]);

  return (
    <section id="selected-teams" className="pt-0 pb-20 bg-[#FFFBEB] border-t-4 border-black">
      <div className="w-full overflow-hidden border-y-4 border-black pixel-bg-yellow">
        <style>{`
          @keyframes marquee-no-gap {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .marquee-no-gap {
            animation: marquee-no-gap 22s linear infinite;
          }
        `}</style>
        <div className="marquee-no-gap flex w-max">
          <p className="whitespace-nowrap py-3 font-black text-base md:text-xl uppercase">
            Selected Teams Are Live • Congrats, You Cracked It • Team Leads, RSVP Before The Inbox Goblins Strike • Ctrl+F Your Squad And Lock In •
          </p>
          <p aria-hidden="true" className="whitespace-nowrap py-3 font-black text-base md:text-xl uppercase">
            Selected Teams Are Live • Congrats, You Cracked It • Team Leads, RSVP Before The Inbox Goblins Strike • Ctrl+F Your Squad And Lock In •
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 pt-10">

        <div className="text-center mb-10">
          <h2 className="inline-block text-3xl md:text-6xl font-black uppercase tracking-tighter">
            <span className="bg-[#5CE1E6] px-4 md:px-6 py-2 md:py-3 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] md:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] inline-block transform -rotate-1 hover:rotate-0 transition-transform">
              Selected Participants
            </span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto mb-8">
          <label htmlFor="team-search" className="sr-only">
            Search selected participants
          </label>
          <input
            id="team-search"
            type="text"
            placeholder="Search by serial no, team name, or team member..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full bg-white border-4 border-black px-4 py-3 text-base md:text-lg font-bold shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] focus:outline-none focus:bg-[#FFF7D1]"
          />
          {ctfTriggered && (
            <p className="mt-3 text-xs md:text-sm font-black uppercase text-gray-700">
              Nice recon, hacker. Aegis wrote the challenge and still pwned the leaderboard.
            </p>
          )}
        </div>

        <div ref={tableRef} className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
          <div className="grid grid-cols-[90px_1.2fr_1.8fr] md:grid-cols-[110px_1.2fr_1.8fr] bg-black text-white font-black uppercase text-xs md:text-sm">
            <div className="p-3 border-r-2 border-white/20">Serial No</div>
            <div className="p-3 border-r-2 border-white/20">Team Name</div>
            <div className="p-3">Team Member</div>
          </div>

          {isLoading && <p className="p-6 font-bold">Loading selected teams...</p>}
          {error && <p className="p-6 font-bold text-red-600">{error}</p>}

          {!isLoading && !error && filteredTeams.length === 0 && (
            <p className="p-6 font-bold">No results found for "{search}".</p>
          )}

          {!isLoading && !error && filteredTeams.length > 0 &&
            filteredTeams.map((team, index) => (
              <div
                key={`${team.teamName}-${team.serialNo}`}
                className={`grid grid-cols-[90px_1.2fr_1.8fr] md:grid-cols-[110px_1.2fr_1.8fr] border-t-2 border-black/10 text-sm md:text-base font-semibold ${index % 2 === 0 ? 'bg-[#FFFDF4]' : 'bg-[#FFFBEB]'
                  }`}
              >
                <div className="p-3 border-r-2 border-black/10">
                  {highlightMatch(team.serialNo.toString(), search)}
                </div>
                <div className="p-3 border-r-2 border-black/10">
                  <span
                    data-protected={isMasked ? '1' : undefined}
                    className={isMasked ? 'inline-block blur-[6px] select-none' : ''}
                  >
                    {highlightMatch(team.teamName, search)}
                  </span>
                </div>
                <div className="p-3">
                  <span
                    data-protected={isMasked ? '1' : undefined}
                    className={isMasked ? 'inline-block blur-[6px] select-none' : ''}
                  >
                    {highlightMatch(team.members, search)}
                  </span>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default SelectedTeams;
