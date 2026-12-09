import React, { useEffect } from 'react';

const Bio: React.FC = () => {
  useEffect(() => {
    document.title = 'Approach — Jesus Carveros';
  }, []);

  return (
    <div id="cat_main">
      <div id="cat_left"></div>
      <div id="cat_right" className="!pt-0 !mt-0 !flex !flex-row !justify-start !items-start !h-auto !min-h-0">
        <div className="max-w-[800px] text-left !pt-0 !mt-0 flex flex-col items-start self-start">
          <h1 className="text-[13px] font-semibold uppercase tracking-widest text-black mb-8">Approach</h1>
          <div className="space-y-7 text-[15px] leading-[1.85] text-black/80 pt-0 mt-0">
            <p>
              Jesus works across photography, film, sound, painting, installation &amp; performance.
            </p>
            <p>
              He uses headlines and text, informed by a career in branding and advertising, to critique mass consumerism, media culture and feelings.
            </p>
            <p>
              Richard Prince, Jean-Michel Basquiat, Donald Judd, Jackson Pollock, Andy Warhol, Jeff Koons, Cy Twombly, Jenny Holzer and Barbara Kruger interest Jesus.
            </p>
            <p>
              Jesus explores notions of identity, mental health, vulnerability, social media, authenticity, agitation, disruption, masking, personal connection and artificial intelligence.
            </p>
            <p>
              He believes art should not represent anything in particular, but that it should unequivocally stand on its own and simply exist.
            </p>
            <p>
              Work is split between minimal and maximal, frequently facilitated by computers, machines, artisans and fabricators.
            </p>
            <p>
              Jesus readily bares his soul, examining the dynamics of intimate, personal relationships and sense of self.
            </p>
            <p>
              Jesus has adopted the term <em>Structural Subversion</em> to describe his approach.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bio;
