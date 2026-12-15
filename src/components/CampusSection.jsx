import { FACILITIES } from '../data/schoolData';

const SCHOOL_FACTS = [
  { value: '61 ปี', label: 'แห่งการสร้างเยาวชนคุณภาพ (ก่อตั้ง พ.ศ. 2508)' },
  { value: '1 : 18', label: 'อัตราส่วนครูต่อนักเรียนโดยเฉลี่ย' },
  { value: '96.4%', label: 'อัตราการสอบติดมหาวิทยาลัยรัฐชั้นนำ' },
  { value: '35+', label: 'ชุมนุมวิชาการ ดนตรี กีฬา และนวัตกรรม' },
];

export function CampusSection() {
  return (
    <section id="campus" className="section section-white">
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title">บรรยากาศและแหล่งเรียนรู้ในโรงเรียน</h2>
            <p className="section-subtitle">
              พื้นที่การเรียนรู้ที่ออกแบบให้เอื้อต่อการทดลอง ค้นคว้า และทำงานร่วมกันอย่างปลอดภัย
            </p>
          </div>
        </div>

        <div className="facilities-grid">
          {FACILITIES.map((item) => (
            <article key={item.id} className="facility-feature">
              <div className="facility-image-wrap">
                <img src={item.image} alt={item.title} loading="lazy" />
              </div>
              <div>
                <p className="facility-subtitle">{item.subtitle}</p>
                <h3 className="facility-title">{item.title}</h3>
                <p className="facility-desc">{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="facts-band" aria-label="ข้อมูลสำคัญของโรงเรียน">
          {SCHOOL_FACTS.map((fact) => (
            <div key={fact.label}>
              <div className="fact-item-value">{fact.value}</div>
              <div className="fact-item-label">{fact.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
