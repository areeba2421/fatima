"use client";

export default function SchoolWebsite() {
  const classes = [
    { id: 1, name: "Junior School", desc: "Playgroup to Grade 5", img: "junior.jpg" },
    { id: 2, name: "Middle School", desc: "Grade 6 to Grade 8", img: "middle.jpg" },
    { id: 3, name: "Senior School", desc: "Grade 9 to Grade 12", img: "senior.jpg" },
  ];

  const teachers = [
    { id: 1, name: "Mrs. Sarah Khan", subject: "Mathematics", img: "nic.jpg" },
    { id: 2, name: "Mr. Ali Ahmed", subject: "Science", img: "pic.jpg" },
    { id: 3, name: "Ms. Areeba", subject: "English", img: "via.jpg" },
  ];

  const events = [
    { id: 1, title: "Sports Day", date: "March 2025", img: "sport.jpg" },
    { id: 2, title: "Science Fair", date: "April 2025", img: "science.jpg" },
    { id: 3, title: "Annual Function", date: "May 2025", img: "event.jpg" },
  ];

  return (
    <div className="bg-gray-50 text-gray-800">
      {/* Navbar */}
      <header className="bg-gradient-to-r from-blue-600 to-green-600 text-white p-4 shadow-md fixed top-0 w-full z-50">
        <nav className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Green Valley School</h1>
          <div className="space-x-4 font-medium">
            <a href="#home" className="hover:text-yellow-300">Home</a>
            <a href="#about" className="hover:text-yellow-300">About</a>
            <a href="#classes" className="hover:text-yellow-300">Classes</a>
            <a href="#teachers" className="hover:text-yellow-300">Teachers</a>
            <a href="#events" className="hover:text-yellow-300">Events</a>
            <a href="#contact" className="hover:text-yellow-300">Contact</a>
          </div>
        </nav>
      </header>

      <main className="pt-20">
        {/* Hero Section */}
        <section id="home" className="text-center py-20 bg-gradient-to-r from-green-100 to-blue-100">
          <h2 className="text-5xl font-extrabold mb-4 text-blue-700">Welcome to Green Valley School</h2>
          <p className="text-lg text-gray-700 mb-6">
            A place where knowledge meets excellence and every student shines.
          </p>
          <img
            src="sch.jpg"
            alt="School"
            className="rounded-xl shadow-lg mx-auto mt-8"
          />
        </section>

        {/* About Section */}
        <section id="about" className="text-center py-16 bg-white">
          <h2 className="text-3xl font-bold mb-4 text-blue-700">About Us</h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Green Valley School has been nurturing young minds since 1995. 
            We focus on academic excellence, character building, and extracurricular activities 
            to ensure the holistic development of our students.
          </p>
        </section>

        {/* Classes Section */}
        <section id="classes" className="py-16 container mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center text-blue-700">Our Classes</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {classes.map((cls) => (
              <div key={cls.id} className="bg-white rounded-xl shadow-lg p-4 hover:shadow-xl transition">
                <img src={cls.img} alt={cls.name} className="rounded-lg w-full h-40 object-cover" />
                <h3 className="text-xl font-semibold mt-4">{cls.name}</h3>
                <p className="text-gray-600">{cls.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Teachers Section */}
        <section id="teachers" className="py-16 bg-gray-100">
          <h2 className="text-3xl font-bold mb-8 text-center text-blue-700">Our Teachers</h2>
          <div className="flex justify-center gap-8">
            {teachers.map((teacher) => (
              <div key={teacher.id} className="bg-white shadow-lg rounded-xl p-6 text-center w-48 hover:scale-105 transition">
                <img src={teacher.img} alt={teacher.name} className="w-20 h-20 rounded-full mx-auto mb-3" />
                <h3 className="font-semibold">{teacher.name}</h3>
                <p className="text-gray-600 text-sm">{teacher.subject}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Events Section */}
        <section id="events" className="py-16 container mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center text-blue-700">Upcoming Events</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {events.map((event) => (
              <div key={event.id} className="bg-white rounded-xl shadow-lg p-4 hover:shadow-xl transition">
                <img src={event.img} alt={event.title} className="rounded-lg w-full h-40 object-cover" />
                <h3 className="text-xl font-semibold mt-4">{event.title}</h3>
                <p className="text-gray-600">{event.date}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 bg-white">
          <div className="max-w-lg mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4 text-blue-700">Contact Us</h2>
            <form className="space-y-4">
              <input type="text" placeholder="Your Name" className="w-full p-3 border rounded-lg" />
              <input type="email" placeholder="Your Email" className="w-full p-3 border rounded-lg" />
              <textarea placeholder="Your Message" className="w-full p-3 border rounded-lg" rows={4} />
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Send
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center p-4">
        <p>© 2025 Green Valley School. All rights reserved.</p>
      </footer>
    </div>
  );
}
