const MissionVision = () => {
    return (
        <div>
             <section className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-primary text-center mb-6">
        What krishokSheba Is Working Toward
        </h2>
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Image */}
          <div className="rounded-3xl overflow-hidden">
            <img
              src="/images/about-one.jpg"
              alt="A farmer working in a field"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Mission & Vision */}
          <div className="space-y-6">
            <div className="bg-primary text-primary-foreground p-6 md:p-8 rounded-2xl">
              <h3 className="text-xl md:text-2xl font-bold mb-3">
                Our Mission
              </h3>
              <p className="text-sm md:text-base leading-relaxed">
                krishokSheba brings crop information, planning tools, and
                farmer-buyer messaging together in a browser-based workspace.
              </p>
            </div>

            <div className="bg-primary text-primary-foreground p-6 md:p-8 rounded-2xl">
              <h3 className="text-xl md:text-2xl font-bold mb-3">Our Vision</h3>
              <p className="text-sm md:text-base leading-relaxed">
                Make agricultural information easier to explore while
                encouraging users to verify important guidance locally.
              </p>
            </div>
          </div>
        </div>

      </section>

        </div>
    );
};

export default MissionVision;