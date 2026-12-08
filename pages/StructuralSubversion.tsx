import React, { useEffect } from 'react';

const PRINCIPLES = [
  {
    title: 'Steal the Surface, Expose the Subtext',
    text: 'Never invent from scratch when culture is already saturated. Take existing advertisements, pop imagery, and clichés, strip away their original context, and re-present them until their underlying absurdity, desire, or toxicity becomes undeniable.',
  },
  {
    title: 'Industrial Precision as a Container',
    text: 'Reject decorative artifice and emotional brushwork in the physical structure. Present ideas in stark, serial, industrial forms—metal, concrete, LED grids, or rigid modular layouts—where the object is simply what it is, forcing the viewer to confront the space and the message directly.',
  },
  {
    title: 'Raw, Urgent Street-Level Truth',
    text: 'Inside or scrawled across those cold, minimal structures, inject visceral human energy. Use anatomical fragments, crossed-out words, crowns, and historical receipts to clash high art with street reality, racism, and mortality.',
  },
  {
    title: 'Language as Public Weaponry',
    text: 'Weaponize truisms, clichés, and bureaucratic doublespeak. Broadcast short, chilling, ambiguous aphorisms on public screens, benches, and buildings so the viewer’s own internal monologue becomes the battleground.',
  },
  {
    title: 'Direct Address and Power Dynamics',
    text: 'Cut through passivity with bold, graphic typography and high-contrast juxtaposition. Use pronouns like “You,” “I,” and “We” to implicate the viewer directly in consumerism, patriarchy, and political control.',
  },
];

const StructuralSubversion: React.FC = () => {
  useEffect(() => {
    document.title = 'Structural Subversion — Jesus Carveros';
  }, []);

  return (
    <div id="cat_main">
      <div id="cat_left"></div>
      <div id="cat_right" className="!pt-0 !mt-0 !flex !flex-row !justify-start !items-start !h-auto !min-h-0">
        <div className="max-w-[800px] text-left !pt-0 !mt-0 flex flex-col items-start self-start">
          <h1 className="text-[13px] font-semibold uppercase tracking-widest text-black mb-8">Structural Subversion</h1>
          <div className="space-y-7 text-[15px] leading-[1.85] text-black/80">
            <p>
              Structural Subversion uses cold, minimal forms to deliver raw, stolen and urgent truths about power, media, and identity.
            </p>
          </div>
          <ol className="list-none p-0 m-0 mt-12 space-y-10">
            {PRINCIPLES.map((principle, index) => (
              <li key={principle.title}>
                <h2 className="text-[13px] font-semibold uppercase tracking-widest text-black mb-3 flex gap-4">
                  <span className="text-black/40 tabular-nums">{String(index + 1).padStart(2, '0')}</span>
                  <span>{principle.title}</span>
                </h2>
                <p className="text-[15px] leading-[1.85] text-black/80">{principle.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};

export default StructuralSubversion;
