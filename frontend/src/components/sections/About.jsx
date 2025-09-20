import React from 'react';
import { User, Target, Lightbulb } from 'lucide-react';
import { content } from '../../data/content';
import Section from '../common/Section';
import Card from '../common/Card';

const About = () => {
  const highlights = [
    {
      icon: <Target className="w-8 h-8 text-primary" />,
      title: "Problem Solver",
      description: "Passionate about identifying challenges and building innovative solutions"
    },
    {
      icon: <Lightbulb className="w-8 h-8 text-primary" />,
      title: "Innovation Focused",
      description: "Always exploring new technologies and methodologies to improve outcomes"
    },
    {
      icon: <User className="w-8 h-8 text-primary" />,
      title: "Detail Oriented",
      description: "Meticulous attention to detail ensuring high-quality deliverables"
    }
  ];

  return (
    <Section id="about" background="secondary">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-text">
              About <span className="text-primary">Me</span>
            </h2>
            <div className="w-20 h-1 bg-primary rounded-full"></div>
          </div>
          
          <p className="text-lg text-textSecondary leading-relaxed">
            {content.about.summary}
          </p>

          {/* Key Strengths */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-text">Key Strengths</h3>
            <div className="grid gap-4">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-start gap-4 group">
                  <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    {item.icon}
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-semibold text-text">{item.title}</h4>
                    <p className="text-textSecondary text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Content - Visual Elements */}
        <div className="space-y-6">
          <Card glass={true} className="p-8">
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <User className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-text mb-2">Professional Focus</h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-textSecondary">Cloud Technologies</span>
                  <div className="flex-1 mx-4 bg-backgroundTertiary rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full w-[90%]"></div>
                  </div>
                  <span className="text-primary font-semibold">90%</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-textSecondary">Full-Stack Development</span>
                  <div className="flex-1 mx-4 bg-backgroundTertiary rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full w-[85%]"></div>
                  </div>
                  <span className="text-primary font-semibold">85%</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-textSecondary">Problem Solving</span>
                  <div className="flex-1 mx-4 bg-backgroundTertiary rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full w-[95%]"></div>
                  </div>
                  <span className="text-primary font-semibold">95%</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Achievement Stats */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="text-center p-6">
              <div className="text-2xl font-bold text-primary mb-1">4+</div>
              <div className="text-textSecondary text-sm">Major Projects</div>
            </Card>
            <Card className="text-center p-6">
              <div className="text-2xl font-bold text-primary mb-1">3+</div>
              <div className="text-textSecondary text-sm">Certifications</div>
            </Card>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;