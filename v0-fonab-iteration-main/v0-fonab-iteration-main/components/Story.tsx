import React from 'react';
import TextReveal from './TextReveal';

const Story = () => {
  return (
    <section id="story">
      <div className="rv story-wrap">
        <div className="ew" style={{ justifyContent: 'center' }}>The Reality</div>
        <TextReveal 
          className="story-text"
          text='"A hotel manager running a mid-size property was manually answering 40+ WhatsApp enquiries a week. Including nights and weekends. We installed a Revenue Engine in 14 days. Last month, her system handled 127 enquiries. She handled zero."'
        />
      </div>
    </section>
  );
};

export default Story;
