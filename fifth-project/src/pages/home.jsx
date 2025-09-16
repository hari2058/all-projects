function Home() {
  return (
    <>
      <div className="bg-black text-white pl-30 pr-30 pt-10 pb-5 grid grid-cols-2 gap-20">
        <div className="p-20">
          <h2 className="text-2xl font-bold">Skills for Real Life</h2>
          <p className="text-shadow-white text-justify">
            Onboard on your journey to get real-life skills. SkillPrompt helps
            you to gain industry specific skills and knowledge with the help of
            experts working in the field. With our Job Ready Program, you will
            build a career and succeed with a guarantee.
          </p>
          <p className="font-bold pt-3 pr-3 pb-3">Are you Job Ready ?</p>
          <p className="font-bold pt-3 pr-3 pb-3">
            Join SkillPrompt Academy to be industry ready
          </p>
          <button
            type="button"
            class="bg-[rgb(49,186,146)] text-white p-1 mt-1 rounded-md"
          >
            Explore Course
          </button>
        </div>
        <div
          class="flex  flex-row justify-center items-center xl:px-o
        "
        >
          <div
            class="border-[rgb(49,186,146)]"
            className=" border border-dotted rounded-4xl w-60 h-60 "
          ></div>
        </div>
      </div>
      <div className="grid grid-cols-2 pl-30 pr-30 pt-10 pb-5  gap-30">
        <div className="mt-20 text-justify  pr-30  pb-20">
          <h3 className="text-4xl font-bold mb-10">
            Learn the Industry Skills from the Professionals
          </h3>
          <p>
            All Courses are taught by the Industry professionals who are
            currently working in the same field of the course of study, this
            will ensure that the student learns the skills that are required in
            the current world.
          </p>
          <button
            type="button"
            class="hover:bg-[rgb(49,186,146)] hover:text-white border-2 p-1 mt-5 rounded-md"
          >
            Learn more about skillPrompt Academy
          </button>
        </div>
        <div>
          <img
            src="homeAcademic.webp-xxl.webp"
            className="w-120 rounded-2xl"
            alt=""
          />
        </div>
      </div>
    </>
  );
}
export default Home;
