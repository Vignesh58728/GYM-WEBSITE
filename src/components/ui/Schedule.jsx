const SCHEDULE_DATA = [
  {
    day: "Monday",
    classes: "9:00am - 11:00am",
    flexibility: "---",
    cardio: "1:00pm - 2:00pm",
    hiit: "3:00pm - 5:00pm",
    bodybuilding: "8:00pm - 10:00pm",
    crossfit: "---"
  },
  {
    day: "Tuesday",
    classes: "---",
    flexibility: "10:00am - 11:00pm",
    cardio: "---",
    hiit: "---",
    bodybuilding: "9:00pm - 10:00pm",
    crossfit: "1:00pm - 2:00pm"
  },
  {
    day: "Wednesday",
    classes: "8:00am - 2:00pm",
    flexibility: "10:00am - 2:00pm",
    cardio: "---",
    hiit: "11:00am - 2:00pm",
    bodybuilding: "9:00am - 10:00am",
    crossfit: "---"
  },
  {
    day: "Thursday",
    classes: "9:00am - 2:00pm",
    flexibility: "---",
    cardio: "11:00am - 2:00pm",
    hiit: "3:00pm - 2:00pm",
    bodybuilding: "---",
    crossfit: "---"
  },
  {
    day: "Friday",
    classes: "8:00am - 10:00pm",
    flexibility: "8:00am - 2:00pm",
    cardio: "3:00pm - 2:00pm",
    hiit: "9:00am - 2:00pm",
    bodybuilding: "---",
    crossfit: "---"
  },
  {
    day: "Saturday",
    classes: "9:00am - 1:00pm",
    flexibility: "8:00am - 10:00pm",
    cardio: "10:00am - 2:00pm",
    hiit: "3:00pm - 2:00pm",
    bodybuilding: "8:00am - 10:00pm",
    crossfit: "---"
  }
];

export default function Schedule() {
  return (
    <section id="schedule" className="py-section-gap max-w-container-max mx-auto px-margin-mobile md:px-gutter reveal-element opacity-0 translate-y-10">
      <div className="text-center mb-16">
        <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg uppercase mb-4 tracking-wider">
          OUR SCHEDULE
        </h2>
        <div className="w-24 h-1 bg-primary-container mx-auto mb-8"></div>
        <p className="font-body-md text-body-md text-secondary max-w-2xl mx-auto -mt-4">
          Plan your week and hit your targets with our structured time slots.
        </p>
      </div>

      <div className="w-full bg-surface-container/10 border border-surface-variant p-2 md:p-6 overflow-hidden relative">
        {/* Glow border highlights */}
        <div className="absolute top-0 left-0 w-24 h-1 bg-primary-container"></div>
        
        {/* Scroll Box wrapper for overflow */}
        <div className="overflow-x-auto w-full custom-scrollbar">
          <table className="w-full min-w-[800px] border-collapse text-left">
            <thead>
              <tr className="border-b border-surface-variant/80">
                <th className="p-4 w-[150px]"></th>
                <th className="p-6 font-label-bold text-label-bold uppercase text-primary-container bg-surface-container-low/40">Classes</th>
                <th className="p-6 font-label-bold text-label-bold uppercase text-secondary">Flexibility</th>
                <th className="p-6 font-label-bold text-label-bold uppercase text-secondary">Cardio</th>
                <th className="p-6 font-label-bold text-label-bold uppercase text-secondary">HIIT</th>
                <th className="p-6 font-label-bold text-label-bold uppercase text-secondary">Bodybuilding</th>
                <th className="p-6 font-label-bold text-label-bold uppercase text-secondary">Crossfit</th>
              </tr>
            </thead>
            <tbody className="font-label-bold text-label-bold text-center">
              {SCHEDULE_DATA.map((row, idx) => (
                <tr 
                  key={idx}
                  className="border-b border-surface-variant/50 hover:bg-surface-container/40 transition-colors duration-200"
                >
                  {/* Week Day Cell */}
                  <td className={`p-6 uppercase text-left border-l-4 font-bold text-md ${
                    idx === 0 
                      ? 'text-primary-container border-primary-container bg-surface-container-low/20' 
                      : 'text-secondary border-transparent'
                  }`}>
                    {row.day}
                  </td>
                  
                  {/* Slots Cells */}
                  <td className="p-6 text-on-background">{row.classes}</td>
                  <td className={`p-6 ${row.flexibility === '---' ? 'text-secondary/30' : 'text-on-background'}`}>
                    {row.flexibility}
                  </td>
                  <td className={`p-6 ${row.cardio === '---' ? 'text-secondary/30' : 'text-on-background'}`}>
                    {row.cardio}
                  </td>
                  <td className={`p-6 ${row.hiit === '---' ? 'text-secondary/30' : 'text-on-background'}`}>
                    {row.hiit}
                  </td>
                  <td className={`p-6 ${row.bodybuilding === '---' ? 'text-secondary/30' : 'text-on-background'}`}>
                    {row.bodybuilding}
                  </td>
                  <td className={`p-6 ${row.crossfit === '---' ? 'text-secondary/30' : 'text-on-background'}`}>
                    {row.crossfit}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
