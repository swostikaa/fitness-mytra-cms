import Grid from "@mui/material/Grid";
import Link from 'next/link';
import styles from '@/styles/PageTitle.module.css'
import Features from '@/components/Dashboard/LMSCourses/Features';
import YourProgress from "@/components/Dashboard/LMSCourses/YourProgress";
import ExperienceIQ from "@/components/Dashboard/LMSCourses/ExperienceIQ";
import HoursSpent from "@/components/Dashboard/LMSCourses/HoursSpent";
import MyPlanning from "@/components/Dashboard/LMSCourses/MyPlanning";
import TopInstructor from "@/components/Dashboard/LMSCourses/TopInstructor";
import TotalWatched from "@/components/Dashboard/LMSCourses/TotalWatched";
import ActiveCourse from "@/components/Dashboard/LMSCourses/ActiveCourse";
import CourseCompletion from "@/components/Dashboard/LMSCourses/CourseCompletion";

export default function Dashboard() {
  return (
    <>
      {/* Page title */}
      <div className={styles.pageTitle}>
        <h1>FitnessMytra</h1>
      </div>

      {/* Features */}
      <Features />

      <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 2 }}>
        <Grid item xs={12} md={12} lg={12} xl={8}>
          {/* YourProgress */}
          <YourProgress />

          <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 2 }}>
            <Grid item xs={12} md={12} lg={8}>
              {/* HoursSpent */}
              <HoursSpent />

              {/* TopInstructor */}
              <TopInstructor />
            </Grid>

            <Grid item xs={12} md={12} lg={4}>
              {/* MyPlanning */}
              <MyPlanning />

              {/* TotalWatched */}
              <TotalWatched />
            </Grid>
          </Grid>

          {/* CurrentCourse */}
          {/* <CurrentCourses /> */}
        </Grid>

        <Grid item xs={12} md={12} lg={12} xl={4}>
          {/* ExperienceIQ */}
          <ExperienceIQ />

          {/* ActiveCourse */}
          <ActiveCourse />

          {/* CourseCompletion */}
          <CourseCompletion />

          {/* TopStudents */}
       
        </Grid>
      </Grid>
 
    </>
  );
}
