export default function Home() {
  const works = [
    {
      title: "勤怠管理アプリ",
      description:
        "シンプルで使いやすい勤怠管理をサポートするアプリです。打刻・申請・承認などの機能を実装しました。",
      tech: ["Laravel", "PHP", "JavaScript", "MySQL"],
      demoUrl: "https://attendance-app.vercel.app",
      githubUrl: "https://github.com/izumiyukari/coachtech-attendance.git",
    },
    {
      title: "フリマアプリ",
      description:
        "だれでも簡単に出品・購入できるフリマアプリです。商品一覧・詳細・出品・編集・購入機能を備えています。",
      tech: ["Laravel", "PHP", "JavaScript", "MySQL"],
      demoUrl: "https://attendance-app.vercel.app",
      githubUrl: "https://github.com/izumiyukari/coachtech-flea-market.git",
    },
    {
      title: "お問い合わせフォーム",
      description:
        "シンプルで使いやすいお問い合わせフォームです。バリデーション・メール送信機能を実装しました。",
      tech: ["HTML", "CSS", "JavaScript", "PHP"],
      demoUrl: "https://attendance-app.vercel.app",
      githubUrl: "https://github.com/izumiyukari/fashionably-late.git",
    },
  ];

  const skills = [
    "Laravel",
    "PHP",
    "JavaScript",
    "MySQL",
    "Git / GitHub",
    "Docker",
  ];

  return (
    <main className="bg-[#FEF6F6] text-[#5f5555] min-h-screen">
      {/* Header */}
      <header className="max-w-7xl mx-auto px-8 py-8 flex justify-between items-center">
        <div>
          <h1 className="text-4xl text-[#E8B4B8] tracking-wide font-light">
            Yukari Izumi
          </h1>

          <p className="tracking-[0.4em] text-sm mt-2 text-[#b79a9d]">
            PORTFOLIO
          </p>
        </div>

        <nav className="hidden md:flex gap-10 text-sm tracking-widest">
          <a href="#">HOME</a>
          <a href="#">ABOUT</a>
          <a href="#">WORKS</a>
          <a href="#">SKILLS</a>
          <a href="#">CONTACT</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-8 py-20 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="tracking-[0.3em] text-[#d4a6aa] text-sm mb-8">
            WEB APPLICATION ENGINEER
          </p>

          <h2 className="text-5xl leading-[1.8] font-light mb-10">
            暮らしに寄り添う、
            <br />
            使いやすいWebアプリを
            <br />
            つくります。
          </h2>

          <p className="leading-9 text-[#756d6d] mb-10">
            ママ目線の気づきや、事務職の経験を活かして、
            <br />
            誰にとってもわかりやすく、安心して使える
            <br />
            Webアプリケーションを開発しています。
          </p>

          <button className="bg-[#E8B4B8] hover:opacity-90 transition text-white px-10 py-4 rounded-full tracking-widest">
            ABOUT ME →
          </button>
        </div>

        <div className="relative flex justify-center items-center">
          <div className="w-[420px] h-[420px] rounded-full bg-[#F5D6D9]/40 absolute" />

          <div className="relative text-center z-10">
            <div className="text-[#d8a3a8] text-7xl mb-6">❀</div>

            <p className="leading-10 text-lg">
              「こうだったらもっと便利なのに」
              <br />
              をカタチに。
            </p>

            <p className="mt-8 leading-9 text-[#756d6d]">
              使いやすさ・わかりやすさ・助かる
              <br />
              と思ってもらえるアプリを
              <br />
              目指しています。
            </p>
          </div>
        </div>
      </section>

      {/* Wave */}
      <div className="h-24 bg-gradient-to-b from-[#FEF6F6] to-[#f9eeee] rounded-t-[100%]" />

      {/* About */}
      <section className="bg-[#fffafa] py-24 px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-3xl tracking-[0.2em] mb-12">ABOUT ME</h3>

          <p className="leading-10 text-[#756d6d]">
            事務職としての経験や、家族との日々の中で感じた
            「こうだったらもっと便利なのに」という気づきをきっかけに、
            <br />
            Webアプリ開発の学習を始めました。
            コーチテックでの学習を通して、
            Laravel・JavaScriptを中心に、
            <br />
            実践的な開発スキルを身につけています。
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-20">
            <div className="bg-white rounded-3xl p-10 shadow-sm border border-[#f4e5e6]">
              <div className="text-5xl mb-5 text-[#E8B4B8]">♡</div>

              <h4 className="text-xl mb-4">ママ目線の視点</h4>

              <p className="leading-8 text-sm text-[#756d6d]">
                使う人の気持ちに寄り添った
                <br />
                設計を大切にしています。
              </p>
            </div>

            <div className="bg-white rounded-3xl p-10 shadow-sm border border-[#f4e5e6]">
              <div className="text-5xl mb-5 text-[#A9C9C7]">☐</div>

              <h4 className="text-xl mb-4">事務経験を活かして</h4>

              <p className="leading-8 text-sm text-[#756d6d]">
                業務効率化の視点や
                <br />
                細やかな気配りを意識しています。
              </p>
            </div>

            <div className="bg-white rounded-3xl p-10 shadow-sm border border-[#f4e5e6]">
              <div className="text-5xl mb-5 text-[#D4E8E6]">✿</div>

              <h4 className="text-xl mb-4">学び続ける姿勢</h4>

              <p className="leading-8 text-sm text-[#756d6d]">
                新しい技術を吸収し
                <br />
                着実にスキルアップしています。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Works */}
      <section className="bg-[#f9eeee] py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl tracking-[0.2em] mb-4">WORKS</h3>

            <p className="text-[#756d6d]">
              これまでに制作したアプリケーション
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {works.map((work) => (
              <div
                key={work.title}
                className="bg-white rounded-3xl p-8 border border-[#f1e2e3] shadow-sm"
              >
                <h4 className="text-2xl text-[#d79ea5] mb-6">
                  {work.title}
                </h4>

                <p className="leading-8 text-[#756d6d] text-sm mb-8">
                  {work.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {work.tech.map((item) => (
                    <span
                      key={item}
                      className="bg-[#f7eeee] px-3 py-1 rounded-full text-xs"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={work.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#E8B4B8] text-white px-6 py-3 rounded-full text-sm tracking-widest"
                  >
                    DEMO
                  </a>

                  <a
                    href={work.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[#E8B4B8] text-[#d79ea5] px-6 py-3 rounded-full text-sm tracking-widest"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="bg-[#fffafa] py-24 px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
          <div className="bg-white rounded-3xl p-10 border border-[#f1e2e3]">
            <h3 className="text-2xl mb-10 tracking-widest">SKILLS</h3>

            <div className="flex flex-wrap gap-5">
              {skills.map((skill) => (
                <div
                  key={skill}
                  className="w-24 h-24 rounded-full bg-[#f7eeee] flex items-center justify-center text-sm text-center"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-10 border border-[#f1e2e3] flex flex-col justify-between">
            <div>
              <h3 className="text-2xl mb-10 tracking-widest">MESSAGE</h3>

              <p className="leading-10 text-[#756d6d]">
                「使いやすい」「わかりやすい」「助かる」と
                思ってもらえる
                Webアプリを作れるエンジニアになりたいです。
                <br />
                ご縁がありましたら、どうぞよろしくお願いいたします。
              </p>
            </div>

            <div className="text-right text-6xl text-[#E8B4B8]/50">
              ❀
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#F5D6D9]/40 py-10 px-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <p className="text-[#756d6d] leading-8">
              ご覧いただきありがとうございます。
              <br />
              ご連絡はお気軽にどうぞ。
            </p>
          </div>

          <button className="bg-[#E8B4B8] text-white px-16 py-4 rounded-full tracking-[0.3em]">
            CONTACT →
          </button>
        </div>

        <p className="text-center text-sm text-[#9c9090] mt-10">
          © 2026 Yukari Izumi Portfolio
        </p>
      </footer>
    </main>
  );
}