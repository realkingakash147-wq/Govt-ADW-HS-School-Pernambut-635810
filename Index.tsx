import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Users, BookOpen, Award, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import schoolPhoto1 from "@/assets/school-photo-1.jpg";
import schoolPhoto2 from "@/assets/school-photo-2.jpg";
import schoolPhoto3 from "@/assets/school-photo-3.jpg";

const Index = () => {
  const stats = [
    { icon: Users, label: "Total Students", value: "708" },
    { icon: GraduationCap, label: "Teaching Staff", value: "8" },
    { icon: BookOpen, label: "Non-Teaching Staff", value: "5" },
    { icon: Award, label: "Years of Excellence", value: "50+" },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-hero text-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Welcome to<br />
              Government ADW Higher Secondary School
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Pernambut - Excellence in Education
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/admissions">
                <Button size="lg" variant="secondary" className="text-lg">
                  Admissions Open
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="text-lg bg-white/10 border-white hover:bg-white/20">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <stat.icon className="w-12 h-12 mx-auto mb-4 text-primary" />
                  <h3 className="text-3xl font-bold text-primary mb-2">{stat.value}</h3>
                  <p className="text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">
                About Our School
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Government ADW Higher Secondary School, Pernambut has been a beacon of quality education in Vellore District. 
                We are proud to be recognized as one of the best schools in the district, consistently delivering top results.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Under the leadership of our esteemed Principal, Mr. Ramesh Kumar, M.Sc., M.Ed., we provide a nurturing 
                environment where students can excel academically and personally.
              </p>
              <Link to="/about">
                <Button size="lg">
                  Read More
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img 
                src={schoolPhoto1} 
                alt="School Building" 
                className="rounded-lg shadow-md w-full h-48 object-cover"
              />
              <img 
                src={schoolPhoto2} 
                alt="School Grounds" 
                className="rounded-lg shadow-md w-full h-48 object-cover mt-8"
              />
              <img 
                src={schoolPhoto3} 
                alt="School Facilities" 
                className="rounded-lg shadow-md w-full h-48 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Motto Section */}
      <section className="py-16 bg-gradient-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Our Motto</h2>
          <p className="text-xl md:text-2xl italic max-w-4xl mx-auto leading-relaxed">
            வாழ்க வாழ்கவே, வாழ்க வாழ்கவே! வளமார் எமது திராவிட நாடு
          </p>
          <p className="text-lg mt-4 opacity-90">
            Hail! Hail! Our land! Rich and fertile Dravidian land!
          </p>
          <p className="text-sm mt-2 opacity-80">- Bharathiyar</p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <GraduationCap className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">Quality Education</h3>
                <p className="text-muted-foreground mb-4">
                  Comprehensive curriculum with experienced teachers
                </p>
                <Link to="/staff">
                  <Button variant="outline">View Staff</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <Award className="w-12 h-12 text-secondary mb-4" />
                <h3 className="text-xl font-bold mb-2">Achievements</h3>
                <p className="text-muted-foreground mb-4">
                  District's best school with top results
                </p>
                <Link to="/achievements">
                  <Button variant="outline">View Achievements</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <BookOpen className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-xl font-bold mb-2">Scholarships</h3>
                <p className="text-muted-foreground mb-4">
                  Multiple scholarship opportunities available
                </p>
                <Link to="/students">
                  <Button variant="outline">Learn More</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
  
