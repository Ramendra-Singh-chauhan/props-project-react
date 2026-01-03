import Ccard from './components/Ccard'

const App = () => {

  const jobList = [
  
  {
    companyLogo: "https://imgs.search.brave.com/f98xGVo2iSSHvyvyxYd2yNTCHBb4H7cKIOxARxtGz4c/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/cG5nYWxsLmNvbS93/cC1jb250ZW50L3Vw/bG9hZHMvMTMvRmFj/ZWJvb2stTWV0YS1Q/TkctQ2xpcGFydC0z/MDB4MjI1LnBuZw",
    companyName: "Meta",
    post: "Backend Engineer",
    dateOfPost: "5 days ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    workPerHourDollar: 55,
    location: "Gurgaon"
  },
  {
    companyLogo: "https://imgs.search.brave.com/e_IikEGcFwx0TmVk9d3BuqeQOuCZZEQFgOxzZeLXWKk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjAv/NDg5LzI5Mi9zbWFs/bC8zZC1sb2dvLW9m/LWFwcGxlLWlwaG9u/ZS1mcmVlLXBuZy5w/bmc",
    companyName: "Apple",
    post: "Frontend Engineer",
    dateOfPost: "5 days ago",
    tag1: "Full Time",
    tag2: "Junior Level",
    workPerHourDollar: 40,
    location: "Bangalore"
  },
  {
    companyLogo: "https://imgs.search.brave.com/wy5AwQuJ4OPQDQD3Obzm_IA-GVfWL0ikd3LVY2t26_8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNDIv/MTY1LzgxMS9zbWFs/bC9uZXRmbGl4LWxv/Z28tdHJhbnNwYXJl/bnQtYmFja2dyb3Vu/ZC1mcmVlLXBuZy5w/bmc",
    companyName: "Netflix",
    post: "Full Stack Developer",
    dateOfPost: "5 days ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    workPerHourDollar: 70,
    location: "Remote"
  },
  {
    companyLogo: "https://imgs.search.brave.com/nxpRDyPTsGfkar0bt_0-5yoSw_6HF6Fcx4dVrPTVNrU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzEyLzA0/LzMzLzEyMDQzM2I2/YWM2MTgzODYzZjk3/OWQyMDFkYTJmZjA1/LmpwZw",
    companyName: "Microsoft",
    post: "Data Analyst",
    dateOfPost: "5 days ago",
    tag1: "Part Time",
    tag2: "Junior Level",
    workPerHourDollar: 35,
    location: "Noida"
  },
  {
    companyLogo: "https://imgs.search.brave.com/dEzp1OUsMwShmkbULoZ6t0hPQOt7igpmYikqWs7idaw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzU5LzVh/LzhjLzU5NWE4Y2Ez/NjU0ZDQyMGFmMWZi/MDQzZmQwNTk3NmI5/LmpwZw",
    companyName: "Tesla",
    post: "ML Engineer",
    dateOfPost: "5 days ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    workPerHourDollar: 65,
    location: "Pune"
  },
  {
    companyLogo: "https://imgs.search.brave.com/6HLVNsll9sI8QF46w8Ii3ABmHcFcRnXB1ZlmCn9SFzc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuc3RpY2twbmcu/Y29tL3RodW1icy82/MTM3OGQ1NTRiOTY2/MDAwMDRmNjc2ZTcu/cG5n",
    companyName: "IBM",
    post: "React Developer",
    dateOfPost: "5 days ago",
    tag1: "Part Time",
    tag2: "Junior Level",
    workPerHourDollar: 28,
    location: "Chennai"
  },
  {
    companyLogo: "https://imgs.search.brave.com/NiboZG35JUkM91k0uvjRY3hsdxuDZCYnUHrxL-HkfMo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/cG5nbWFydC5jb20v/ZmlsZXMvMjMvT3Jh/Y2xlLUxvZ28tUE5H/LUZpbGUucG5n",
    companyName: "Oracle",
    post: "Software Engineer",
    dateOfPost: "5 days ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    workPerHourDollar: 45,
    location: "Bangalore"
  },
  {
    companyLogo: "https://imgs.search.brave.com/CU07Rj_DG26UH49RAQB93d0qf0dTvkraUQ_7df5Oruc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNDIv/MTY1LzgxNi9zbWFs/bC9nb29nbGUtbG9n/by10cmFuc3BhcmVu/dC1mcmVlLXBuZy5w/bmc",
    companyName: "Google",
    post: "Senior Software Engineer",
    dateOfPost: "5 days ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    workPerHourDollar: 60,
    location: "Bangalore"
  },
  {
    companyLogo: "https://imgs.search.brave.com/44qqsdy2IFMRKu_ns-mrWp9EGVQwf7-ee-xyeYV2OEY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/cG5nbWFydC5jb20v/ZmlsZXMvQW1hem9u/LUxvZ28tUE5HLUhE/LUlzb2xhdGVkLnBu/Zw",
    companyName: "Amazon",
    post: "Junior Software Engineer",
    dateOfPost: "5 days ago",
    tag1: "Part Time",
    tag2: "Junior Level",
    workPerHourDollar: 30,
    location: "Hyderabad"
  },

  {
    companyLogo: "https://imgs.search.brave.com/LhA4DVW0rT-8YSW_U_ltwuXzLiFgzqZp79L4h6cy6eI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNjYv/MTE4LzUyMi9zbWFs/bC9hZG9iZS1pbmRl/c2lnbi1zZXJ2ZXIt/aWNvbi1hcHAtbG9n/by1lZGl0YWJsZS10/cmFuc3BhcmVudC1i/YWNrZ3JvdW5kLXBy/ZW1pdW0tc29jaWFs/LW1lZGlhLWRlc2ln/bi1mb3ItZGlnaXRh/bC1kb3dubG9hZC1m/cmVlLXBuZy5wbmc",
    companyName: "Adobe",
    post: "Software Engineer Intern",
    dateOfPost: "5 days ago",
    tag1: "Part Time",
    tag2: "Junior Level",
    workPerHourDollar: 22,
    location: "Noida"
  }
];



  return (
    <div className='parent'>
       {jobList.map((elem, index) => (
  <Ccard
    key={index}
    logo={elem.companyLogo}
    company={elem.companyName}
    post={elem.post}
    tag1={elem.tag1}
    tag2={elem.tag2}
    dop={elem.dateOfPost}
    wph={elem.workPerHourDollar}
    location={elem.location}
  />
))}

    </div>
  )
}

export default App
