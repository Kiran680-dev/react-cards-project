import Cards from "./components/Cards"

const App = () => {
  const users = [
    {
      name: "Kiran Devi",
      job: "Frontend Developer",
      image: "https://i.pinimg.com/1200x/30/51/c2/3051c2c54119aee3ed74384ae63cd3d4.jpg",
      skills: ["HTML", "CSS", "JavaScript", "React"],
      social: {
        instagram: "https://instagram.com/username",
        twitter: "https://twitter.com/username",
        facebook: "https://facebook.com/username",
        telegram: "https://t.me/username"
      }
    },
    {
      name: "Rohit Sharma",
      job: "Backend Developer",
      image: "https://i.pinimg.com/1200x/52/02/9b/52029bdfe324a17daf27f88b568c145b.jpg",
      skills: ["Node.js", "Express", "MongoDB", "API"],
      social: {
        instagram: "https://instagram.com/username",
        twitter: "https://twitter.com/username",
        facebook: "https://facebook.com/username",
        telegram: "https://t.me/username"
      }
    },
    {
      name: "Priya Singh",
      job: "Full Stack Developer",
      image: "https://i.pinimg.com/1200x/a1/d1/f7/a1d1f72bff71c3a6d0163dbbb7558fe1.jpg",
      skills: ["HTML", "CSS", "JavaScript", "React.js"],
      social: {
        instagram: "https://instagram.com/username",
        twitter: "https://twitter.com/username",
        facebook: "https://facebook.com/username",
        telegram: "https://t.me/username"
      }
    },
    {
      name: "Aman Verma",
      job: "UI Designer",
      image: "https://i.pinimg.com/1200x/b4/da/41/b4da41e6f13befa5205fba03f6d6f7f1.jpg",
      skills: ["Figma", "Adobe XD", "Photoshop", "Canva"],
      social: {
        instagram: "https://instagram.com/username",
        twitter: "https://twitter.com/username",
        facebook: "https://facebook.com/username",
        telegram: "https://t.me/username"
      }
    },
    {
      name: "Neha Gupta",
      job: "Web Developer",
      image: "https://i.pinimg.com/1200x/10/d5/59/10d559f3815c4e76757ed4afd0c6a32c.jpg",
      skills: ["HTML", "CSS", "Bootstrap", "React"],
      social: {
        instagram: "https://instagram.com/username",
        twitter: "https://twitter.com/username",
        facebook: "https://facebook.com/username",
        telegram: "https://t.me/username"
      }
    },
    {
      name: "Arjun Mehta",
      job: "React Developer",
      image: "https://i.pinimg.com/1200x/da/0e/cc/da0ecc234782630806c4e1ff6f61e8d3.jpg",
      skills: ["React", "Redux", "JavaScript", "Java"],
      social: {
        instagram: "https://instagram.com/username",
        twitter: "https://twitter.com/username",
        facebook: "https://facebook.com/username",
        telegram: "https://t.me/username"
      }
    },
    {
      name: "Sneha Kapoor",
      job: "Software Engineer",
      image: "https://i.pinimg.com/1200x/06/2b/b6/062bb68c9710637e231b75b1150f1664.jpg",
      skills: ["Java", "Spring Boot", "SQL", "MongoDB"],
      social: {
        instagram: "https://instagram.com/username",
        twitter: "https://twitter.com/username",
        facebook: "https://facebook.com/username",
        telegram: "https://t.me/username"
      }
    },
    {
      name: "Vikas Yadav",
      job: "Frontend Developer",
      image: "https://i.pinimg.com/1200x/78/c0/24/78c02402793de53c6d0dbc6fcb14998c.jpg",
      skills: ["HTML", "CSS", "Tailwind", "JavaScript"],
      social: {
        instagram: "https://instagram.com/username",
        twitter: "https://twitter.com/username",
        facebook: "https://facebook.com/username",
        telegram: "https://t.me/username"
      }
    },
    {
      name: "Pooja Sharma",
      job: "Backend Developer",
      image: "https://i.pinimg.com/1200x/b9/95/85/b995857a0668cc238d902d3967f3def0.jpg",
      skills: ["Python", "Django", "API", "SQL"],
      social: {
        instagram: "https://instagram.com/username",
        twitter: "https://twitter.com/username",
        facebook: "https://facebook.com/username",
        telegram: "https://t.me/username"
      }
    },
    {
      name: "Rahul Jain",
      job: "MERN Developer",
      image: "https://i.pinimg.com/1200x/9c/3d/41/9c3d415cab740b33408739ae8924c5d4.jpg",
      skills: ["MongoDB", "Express", "React", "Node"],
      social: {
        instagram: "https://instagram.com/username",
        twitter: "https://twitter.com/username",
        facebook: "https://facebook.com/username",
        telegram: "https://t.me/username"
      },
    },
    {
      name: "Kapil Koli",
      job: "Full Stack devloper",
      image: "https://i.pinimg.com/1200x/71/a5/c6/71a5c6fe2d6ae1afec74521fce6548c4.jpg",
      skills: ["React", "Flask", "SQL", "Java"],
      social: {
        instagram: "https://instagram.com/username",
        twitter: "https://twitter.com/username",
        facebook: "https://facebook.com/username",
        telegram: "https://t.me/username"
      }
    },
    {
      name: "Kuldeep Singh",
      job: "UI/UX Designer",
      image: "https://i.pinimg.com/1200x/2e/e7/e6/2ee7e6d1c4f31e705e3a94cb9ddd7f60.jpg",
      skills: ["Figma", "Adobe XD", "Photoshop", "Canva"],
      social: {
        instagram: "https://instagram.com/username",
        twitter: "https://twitter.com/username",
        facebook: "https://facebook.com/username",
        telegram: "https://t.me/username"
      }
    },
  ];

  return (
    <div className='container'>
    {users.map(function (elem, idx) {
      return <div key={idx}>
      <Cards image={elem.image} name={elem.name} job={elem.job} skills={elem.skills} social={elem.social}/>
      </div>
    })}
    </div>
  )
}

export default App
