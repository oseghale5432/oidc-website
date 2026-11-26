import type { Metadata } from 'next';
import Link from 'next/link';
import PageTitle from '@/components/site/PageTitle';

export const metadata: Metadata = {
  title: 'Approval Process - Orange Island Lagos',
  description: 'How building approval works on Orange Island: OIDC concept approval, Lagos State approvals, the OIDC construction permit and post-construction, plus the early pre-construction permit.',
};

export default function ApprovalProcessPage() {
  type Stage = { id: number; title: string; badge?: string; note?: string; oidc: string[]; subscriber: string[] };
  const stages: Stage[] = [
    {
      id: 1,
      title: 'CONCEPT DESIGN APPROVAL',
      note: 'Your architect prepares a concept design package and submits it to OIDC. Approval is required before you go to Lagos State.',
      oidc: [
        'Review the concept design package against the plot regulations',
        'Issue a Concept Approval Letter (stamped “ACCEPTED”)',
      ],
      subscriber: [
        'Submit a concept design package prepared by your architect: \n• Site plan with analysis \n• Floor plans \n• Roof plan \n• Sections (minimum 2) \n• Elevations (all sides) \n• 3D perspective views \n• Finish schedule',
        'Ensure all drawings are to scale and properly dimensioned',
      ],
    },
    {
      id: 2,
      title: 'LAGOS STATE APPROVALS',
      note: 'With your Concept Approval Letter, process your approvals directly with Lagos State.',
      oidc: [
        'No OIDC action or fees at this stage — all statutory payments are made directly to Lagos State',
      ],
      subscriber: [
        'Obtain a planning permit from the Lagos State Physical Planning Permit Authority (LASPPPA)',
        'Obtain construction approval from the Lagos State Building Control Agency (LASBCA)',
        'Bring the approved drawings back to OIDC to apply for your Construction Permit',
      ],
    },
    {
      id: 3,
      title: 'CONSTRUCTION PERMIT',
      note: 'Issued by OIDC after Lagos State has approved your designs. Full construction can only begin once you hold this permit.',
      oidc: [
        'Review all documents.',
        'Approve and prepare construction permit',
        'Organize a mandatory induction exercise in site office',
        'Issue construction permit',
        'Conduct routine inspections to ensure all compliance has been met',
      ],
      subscriber: [
        'Soft / Hard copy of Lagos State Government (LASPPA & LABSCA)',
        'Evidence of building insurance',
        'Endorsed OIMC / Approved Copy of: \n• Architectural Drawings \n• Structural Drawings \n• Electrical Design \n• Mechanical Design \n• Soil Test / Geotechnical Report \n• Structural Drawings with Calculation Sheets.',
        'Endorsed by a COREN Certified Engr: \n• A Copy of structural indemnity letter. \n• Safety Commission Clearance (lasg) \n• Evidence of Application from Lagos State Material Testing (LSMTL). \n• Contractors Third Party Insurance Package \n• A Copy of Contractors Construction Method statement. \n• Evidence of Installation of Project Signage on site \n• Availability of Functional / Installed Mobile Toilet on site',
      ],
    },
    {
      id: 4,
      title: 'POST CONSTRUCTION',
      oidc: [
        'Inspection of OI infrastructures',
        'Receive a copy of certificate of fitness for habitation.',
        'Connect to OI facilities (Power, water, sewage) upon confirmation of compliance.',
        'Refund of caution fees (upon confirmation of no default)',
      ],
      subscriber: [
        'Submit certificate of fitness for habitation from LASG.',
      ],
    },
    {
      id: 0,
      title: 'PRE-CONSTRUCTION PERMIT',
      badge: 'Early start · optional',
      note: 'Available once your Development Fee has been made — OIDC can issue it while your designs are still being approved. It allows site preparation only (site clearing, sand filling, fencing, soil testing, beacon positioning), not full construction.',
      oidc: [
        'Send development fees',
        'Send OI development guidance manual',
        'Send OI rules and regulations',
        'Send Orange Island safety health environment and quality (sheq) policy',
        'Send OI preconstruction permit',
      ],
      subscriber: [
        'Pay development fees',
        'Acknowledge OI development guidance manual',
        'Acknowledge OI rules and regulations',
        'Acknowledge OI safety health environment and quality (sheq) policy',
        'Acknowledge OI fence concept design',
        'Receive preconstruction permit',
      ],
    },
  ];

  return (
    <div className="reference-document min-h-screen bg-white pb-24 text-[#3e403f]">
      <PageTitle
        title="Approval Process"
        crumbs={[{ label: 'Building on the island', href: '/building' }, { label: 'Approval process' }]}
        intro="Responsibilities, documentation and decisions required before, during and after construction."
      />

      {/* Main Content */}
      <section className="relative mx-auto max-w-[1300px] px-6 py-20 lg:px-8">
        <div className="overflow-hidden rounded-[10px] border border-[#dce0e5] bg-white">
          <div className="border-b border-[#dce0e5] p-10 text-left md:p-12">
            <h2 className="text-sm font-bold tracking-widest text-orange-600 uppercase mb-3">
              Requirements for Construction
            </h2>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Construction Document Flow
            </h3>
            <p className="text-gray-600 max-w-3xl leading-relaxed font-light text-lg">
              Approvals move between Orange Island (OIDC) and Lagos State: OIDC approves your concept design, Lagos State approves your drawings, then OIDC issues your Construction Permit. A Pre-construction Permit can be issued earlier, once your Development Fee has been made.
            </p>
          </div>

          <div className="bg-[#f8f8f8] p-6 md:p-10">
            <div className="grid gap-8 lg:grid-cols-2">
              {stages.map((stage) => (
                <div key={stage.id} className={`overflow-hidden rounded-[10px] bg-white ${stage.badge ? 'border-2 border-dashed border-[#C9B8A6] lg:col-span-2' : 'border border-[#dce0e5]'}`}>
                  {/* Stage Header */}
                  <div className="flex items-center gap-4 border-b border-[#dce0e5] bg-white px-8 py-5 text-[#202124]">
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xl font-bold ${stage.badge ? 'bg-[#FFF1E3] text-[#A9481A]' : 'bg-[#0E2838] text-white'}`}>
                      {stage.badge ? '★' : stage.id}
                    </span>
                    <div>
                      {stage.badge && <p className="text-xs font-bold uppercase tracking-widest text-[#A9481A]">{stage.badge}</p>}
                      <h4 className="text-xl font-bold tracking-wide">{stage.title}</h4>
                    </div>
                  </div>
                  {stage.note && (
                    <p className="border-b border-[#dce0e5] bg-[#FBF8F3] px-8 py-4 text-sm leading-relaxed text-[#3A4650]">{stage.note}</p>
                  )}

                  {/* Stage Details Split */}
                  <div className="grid divide-y divide-gray-100">
                    
                    {/* OIDC Column */}
                    <div className="p-8">
                      <h5 className="text-sm font-bold tracking-widest text-gray-900 uppercase mb-6 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                        OIDC Responsibilities
                      </h5>
                      <ul className="space-y-4">
                        {stage.oidc.map((item, i) => (
                          <li key={i} className="flex items-start gap-3 text-gray-600 text-sm leading-relaxed">
                            <span className="text-orange-500 font-bold mt-0.5">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Subscriber Column */}
                    <div className="p-8 bg-gray-50/30">
                      <h5 className="text-sm font-bold tracking-widest text-gray-900 uppercase mb-6 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                        Subscriber Responsibilities
                      </h5>
                      <ul className="space-y-4">
                        {stage.subscriber.map((item, i) => (
                          <li key={i} className="flex items-start gap-3 text-gray-600 text-sm leading-relaxed whitespace-pre-line">
                            <span className="text-emerald-500 font-bold mt-0.5">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <h4 className="text-2xl font-bold text-gray-900 mb-6">Need Further Assistance?</h4>
          <div className="flex justify-center gap-4">
            <Link
              href="/contact"
            className="rounded-[5px] bg-[#202124] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#3e403f]"
            >
              Contact Town Planning
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
