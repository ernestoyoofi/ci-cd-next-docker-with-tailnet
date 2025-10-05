import Image from "next/image";

export default function Home() {
  return <div className="w-full h-dvh flex flex-col items-center justify-center">
    <Image
      width={140}
      height={140}
      loading="lazy"
      alt="Shiroko Dance Chibi"
      src="https://c.tenor.com/bLEBFmAZaqQAAAAd/tenor.gif"
    />
    <div className="text-center max-w-md">
      <h2 className="text-2xl font-bold my-3.5 mt-10">Yeayy!!, it Work Sensei!</h2>
      <p>Change Some Text Or Adding Component To Check Continuous Deployment</p>
      <a href="https://www.redhat.com/en/topics/devops/what-is-ci-cd" target="_blank" className="text-center px-5 py-1.5 rounded-md bg-blue-500 text-white inline-block mt-3.5 font-semibold">What Is CI/CD?</a>
    </div>
  </div>
}