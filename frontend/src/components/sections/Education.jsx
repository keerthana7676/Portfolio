import React from 'react';
import { GraduationCap, Calendar, TrendingUp } from 'lucide-react';
import { content } from '../../data/content';
import Section from '../common/Section';
import Card from '../common/Card';

const Education = () => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Pursuing':
        return 'bg-blue-400/10 text-blue-400 border-blue-400/30';
      case 'Completed':
        return 'bg-primary/10 text-primary border-primary/30';
      default:
        return 'bg-backgroundTertiary text-textSecondary border-border';
    }
  };

  return (
    <Section id="education" background="secondary">
      <div className="space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold text-text">
            <span className="text-primary">Education</span> & Academic Journey
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto"></div>
          <p className="text-lg text-textSecondary max-w-2xl mx-auto">
            Building a strong foundation in computer science and applications
          </p>
        </div>

        {/* Education Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:transform md:-translate-x-px"></div>

          <div className="space-y-12">
            {content.education.map((edu, index) => (
              <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 w-8 h-8 bg-primary rounded-full border-4 border-background transform md:-translate-x-1/2 flex items-center justify-center z-10">
                  <GraduationCap className="w-4 h-4 text-background" />
                </div>

                {/* Content */}
                <div className={`flex-1 ml-16 md:ml-0 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <Card className="space-y-6" hover={true}>
                    {/* Education Header */}
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <h3 className="font-bold text-text text-xl">{edu.degree}</h3>
                        <p className="text-primary font-semibold text-lg">{edu.institution}</p>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-sm font-semibold border ${getStatusColor(edu.status)}`}>
                        {edu.status}
                      </div>
                    </div>

                    {/* Education Details */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-textSecondary">
                        <Calendar className="w-4 h-4" />
                        <span>{edu.duration}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-primary" />
                        <span className="text-textSecondary">Performance: </span>
                        <span className="font-semibold text-primary">{edu.performance}</span>
                      </div>
                    </div>

                    {/* Progress indicator for current education */}
                    {edu.status === 'Pursuing' && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-textSecondary">Progress</span>
                          <span className="text-primary font-semibold">In Progress</span>
                        </div>
                        <div className="w-full bg-backgroundTertiary rounded-full h-2">
                          <div className="bg-primary h-2 rounded-full w-[75%] animate-pulse"></div>
                        </div>
                      </div>
                    )}

                    {/* Decorative element */}
                    <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-primary/30 rounded-l-2xl"></div>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Academic Summary */}
        <Card glass={true} className="p-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">{content.education.length}</div>
              <div className="text-textSecondary">Degrees Completed/Pursuing</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">8.23</div>
              <div className="text-textSecondary">Average CGPA</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">
                {new Date().getFullYear() - 2020}+
              </div>
              <div className="text-textSecondary">Years of Study</div>
            </div>
          </div>
        </Card>
      </div>
    </Section>
  );
};

export default Education;