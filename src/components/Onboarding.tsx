import { NURSERIES } from '../data/nurseries'

interface Props {
  onComplete: () => void
}

export function Onboarding({ onComplete }: Props) {
  const features = [
    {
      num: '01',
      title: '鎌ケ谷市の制度・手続きを時期別に自動整理',
      desc: '予定日を入れるだけで、その時期に必要な手続きを推奨期間つきで一覧化します。',
    },
    {
      num: '02',
      title: '夫婦で決めた予定だけをカレンダーへ登録',
      desc: '夫婦で決めた予定だけを、GoogleカレンダーやiPhoneカレンダーに追加できます。',
    },
    {
      num: '03',
      title: 'パパ単独で動ける手続き・保活・助成金を一元管理',
      desc: `委任状の条件や同時手続きのコツ、市内${NURSERIES.length}施設の比較、助成金のもらい損ね防止までひとつの画面で。`,
    },
    {
      num: '04',
      title: 'ログイン不要・端末内保存でプライバシーを保護',
      desc: '登録不要。データは端末内だけに保存され、共有リンクを発行した時だけ相手に渡ります。',
    },
  ]

  return (
    <section className="onboarding-card">
      <div className="onboarding-head">
        <span className="kicker">KAMAGAYA PARENTING SCHEDULE</span>
        <h2>かまがや親子カレンダー</h2>
        <p>鎌ケ谷市の妊娠・出産・育児の手続きと準備を、時期に合わせて夫婦で分担・管理できます。</p>
      </div>

      <div className="onboarding-grid">
        {features.map((f) => (
          <div key={f.num} className="onboarding-item">
            <span className="onboarding-num">{f.num}</span>
            <div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="onboarding-foot">
        <button type="button" className="primary large-btn" onClick={onComplete}>
          予定日を入れてはじめる
        </button>
      </div>
    </section>
  )
}
