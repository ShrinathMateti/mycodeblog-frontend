const About = () => {
  return (
    <section className="py-10 px-6">
      <h3 className="text-3xl font-bold text-center mb-8">
        About Us - MyCodeBlog
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Image Section */}
        <div className="flex justify-center">
          <img
            src="https://www.narayanagroup.com/images/blog-mobile.jpg"
            alt="About MyCodeBlog"
            className="rounded-lg shadow-lg w-full max-w-md object-cover"
          />
        </div>

        {/* Text Section */}
        <div className="space-y-6 text-lg leading-relaxed">
          <p>
            Welcome to <span className="font-semibold">MyCodeBlog</span>, your
            go-to place for insightful and easy-to-understand coding tips,
            tutorials, and tech news. We’re passionate about making programming
            accessible and enjoyable for everyone, whether you’re just starting
            out or already coding like a pro.
          </p>

          <p>
            Our team consists of experienced developers who love sharing
            knowledge, practical advice, and the latest trends in software
            development. At <span className="font-semibold">MyCodeBlog</span>,
            you’ll find clear explanations, step-by-step guides, and useful
            examples designed to help you improve your skills and solve
            real-world problems.
          </p>

          <p>
            We believe coding should be fun and rewarding. That’s why we aim to
            create a friendly, supportive community where learning and
            creativity go hand in hand. Join us on this journey, and let’s code
            something amazing together!
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
