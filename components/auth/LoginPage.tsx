import React from 'react'
import PhoneLoginForm from './PhoneLoginForm'

const LoginPage = ({ nextStep }: { nextStep: Function }) => {

  return (
    <div className="min-h-[80vh] flex w-full items-center justify-between gap-10 md:gap-20 ">
      <section className=" w-full md:w-[40%] ">
        {/* Mobile hero, matching the app design */}
        <div className="md:hidden relative -mx-4 mb-14">
          <div className="h-[260px] mx-4 rounded-3xl overflow-hidden relative">
            <img src="/images/bannerImgs/login_page_img.webp" alt="" className="w-full h-full object-cover object-[center_20%]" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-wine/70" />
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-9 bg-cream rounded-2xl shadow-card px-4 py-2">
            <img src="/icons/icon-512.png" alt="Jonah Jewels" className="h-14 w-auto object-contain scale-150" />
          </div>
        </div>
        <div className="space-y-2 text-center md:text-left">
          <h1 className="text-pretty font-besley text-2xl font-semibold text-ink md:text-3xl">
            Welcome to Jonah Jewels!
          </h1>
          <p className="text-pretty font-nunito text-sm md:text-base text-muted-foreground">Login/Signup to get exclusive Jonah privileges</p>
        </div>

        <div className="mt-8">
          <PhoneLoginForm
            nextStep={nextStep}
          />
        </div>
      </section>


      <aside className=" w-full md:w-[60%] hidden md:flex ">
        <img
          src="/images/bannerImgs/login_page_img.webp"
          alt="login banner img"
          className="h-auto w-full rounded-3xl shadow-card object-cover md:h-[520px]"
        />
      </aside>
    </div>
  )
}

export default LoginPage