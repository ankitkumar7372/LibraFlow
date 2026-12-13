import Sidebar from '../components/Sidebar'
import { ArrowRight, BookMarked, ShieldCheck, Users } from 'lucide-react';
import { useAuth } from "../shared/authContext";
import { Link, useNavigate } from 'react-router-dom';
import { homeStyles as s } from "../assets/dummyStyles";
import { createElement } from 'react';



const navItems = [
  {
    label: "Student Dashboard",
    description: "Open issued books, fines, and profile details",
    href: "/user/dashboard",
    match: "/user",
    icon: "dashboard",
  },
  {
    label: "Admin Dashboard",
    description: "Manage student issues, returns, and fines",
    href: "/admin/dashboard",
    match: "/admin",
    icon: "admin",
  },
];

const features = [
  {
    icon: BookMarked,
    title: "Manual book issuing",
    text: "Track manual book issues, due dates, returns, and dynamic fine calculations in one workflow.",
  },
  {
    icon: Users,
    title: "Student self-service",
    text: "Students can review borrowed books, pending fines, academic details, and recent activity quickly.",
  },
  {
    icon: ShieldCheck,
    title: "Admin desk controls",
    text: "Library staff can manage student records, manual book issues, overdue items, and fine settings from the admin area.",
  },
];



function Home() {

const {currentUser, logout} = useAuth();
const navigate = useNavigate();

    const footerItems = currentUser
    ? [
        {
          label: "Logout",
          icon: "login",
          kind: "primary",
          action: () => {
          logout();
          navigate("/");
          },
        },
      ]
    : [
        { label: "Login", href: "/login", icon: "login", kind: "primary" },
        {
          label: "Sign Up",
          href: "/signup",
          icon: "signup",
          kind: "secondary",
        },
      ];

  return (
    <div>
      <Sidebar
      title="LibraFlow"
      subtitle="Library management portal"
      badge="Beautiful theme"
      navItems={navItems}
      footerItems={footerItems}
    />

    <main className= {s.mainContent} >
      <div className= {s.innerContainer}>
        <section className= {s.heroSection}>
          <div className={s.heroGrid}>
            <div>
              <span className={s.heroBadge}>Library Management Website</span>
              <h1 className={s.heroTitle}>
                Manage Students, Books, returns, and fines in one library 
                dashboard.
              </h1>
              <p className={s.heroText}> 
                This library managment portal gives students a focused 
                borrowing dashboard and gives admin a practical workspace for 
                manual circulation, user records and overdue tracking.
              </p>

              <div className={s.heroButtons}>
                {currentUser ?(
                  <Link to={
                    currentUser.role === "admin" ? 
                    "/admin/dashboard" : "/user/dashboard"
                  } className= {s.heroButtonPrimary}>
                    Go To Dashboard
                    <ArrowRight size = {16}/>
                  </Link>
                ) : (
                      <>
                      <Link to="/signUp" className={s.heroButtonPrimary}>
                      Create Account
                      <ArrowRight size={16}/>
                      </Link>

                      <Link to="/logIn" className={s.heroButtonSecondary}>
                      Login Now
                      <ArrowRight size={16}/>
                      </Link>
                      </>
                )} 
              </div>
            </div>

            <div className="grid gap-4">
              <div className={s.infoCard}>
                <p className={s.infoCard}>Library Workflow</p>
                <p className={s.infoCardTitle}>
                  Separate student and admin dashboard built for daily
                  library operations.
                </p>

                <p className={s.infoCardText}>
                  Monitor issue activity, keep profile records updated,and
                  track overdue follow-up without leaving the system.
                </p>
              </div>
            </div>
          </div>
        </section>


        <section className={s.featuresGrid}>
          {features.map(({icon, title, text}) => (
            <article key={title} className={s.featureCard}>
              <span className={s.featuresIconWrapper}>
                {createElement(icon, {size: 22})}
              </span>

              <h2 className={s.featureTitle}>{title}</h2>
              <p className={s.featureText}>{text}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
    </div>
  )
}

export default Home
