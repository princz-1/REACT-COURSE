import Card from '../Components/card.jsx'

const App = () => {

const jobs = [
  {
    id: 1,
    brandLogo: "https://cdn.simpleicons.org/google",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full-time",
    tag2: "Junior Level",
    pay: "$45/hour",
    location: "Bangalore, India"
  },
  {
    id: 2,
    brandLogo: "https://cdn.simpleicons.org/meta",
    companyName: "Meta",
    datePosted: "2 days ago",
    post: "React Developer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$75/hour",
    location: "Mumbai, India"
  },
  {
    id: 3,
    brandLogo: "https://cdn.simpleicons.org/amazon",
    companyName: "Amazon",
    datePosted: "10 days ago",
    post: "Software Engineer",
    tag1: "Full-time",
    tag2: "Mid Level",
    pay: "$55/hour",
    location: "Hyderabad, India"
  },
  {
    id: 4,
    brandLogo: "https://cdn.simpleicons.org/apple",
    companyName: "Apple",
    datePosted: "1 day ago",
    post: "iOS Developer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$80/hour",
    location: "Cupertino, USA"
  },
  {
    id: 5,
    brandLogo: "https://cdn.simpleicons.org/netflix",
    companyName: "Netflix",
    datePosted: "7 days ago",
    post: "UI/UX Designer",
    tag1: "Part-time",
    tag2: "Mid Level",
    pay: "$65/hour",
    location: "Mumbai, India"
  },
  {
    id: 6,
    brandLogo: "https://cdn.simpleicons.org/microsoft",
    companyName: "Microsoft",
    datePosted: "3 days ago",
    post: "Backend Developer",
    tag1: "Full-time",
    tag2: "Junior Level",
    pay: "$50/hour",
    location: "Noida, India"
  },
  {
    id: 7,
    brandLogo: "https://cdn.simpleicons.org/nvidia",
    companyName: "NVIDIA",
    datePosted: "4 days ago",
    post: "AI/ML Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$90/hour",
    location: "Pune, India"
  },
  {
    id: 8,
    brandLogo: "https://cdn.simpleicons.org/adobe",
    companyName: "Adobe",
    datePosted: "6 days ago",
    post: "Full Stack Developer",
    tag1: "Full-time",
    tag2: "Mid Level",
    pay: "$60/hour",
    location: "Bangalore, India"
  },
  {
    id: 9,
    brandLogo: "https://cdn.simpleicons.org/ibm",
    companyName: "IBM",
    datePosted: "8 days ago",
    post: "Cloud Engineer",
    tag1: "Part-time",
    tag2: "Junior Level",
    pay: "$40/hour",
    location: "Chennai, India"
  },
  {
    id: 10,
    brandLogo: "https://cdn.simpleicons.org/oracle",
    companyName: "Oracle",
    datePosted: "12 days ago",
    post: "Database Developer",
    tag1: "Full-time",
    tag2: "Mid Level",
    pay: "$58/hour",
    location: "Hyderabad, India"
  }
];

  return ( 
     <div className="parent">
       {jobs.map(function(elem,idx){

          return <div key={idx}><Card  
          company={elem.companyName}
          post={elem.post}
          datePost={elem.datePosted}
          tag1 = {elem.tag1}
          tag2 = {elem.tag2}
          pay = {elem.pay}
          location = {elem.location}
          logo = {elem.brandLogo}

          />
     </div>
          
       })}
     </div>
  )
}

export default App