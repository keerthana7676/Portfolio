import React from 'react';
import { Code, Database, Cloud, Wrench, Smartphone } from 'lucide-react';
import { content } from '../../data/content';
import Section from '../common/Section';
import Card from '../common/Card';

const Skills = () => {
  const categoryIcons = {
    "Programming Languages": <Code className="w-6 h-6" />,
    "Web Development": <Code className="w-6 h-6" />,
    "Databases": <Database className="w-6 h-6" />,
    "Cloud & Mobile": <Cloud className="w-6 h-6" />,
    "Tools & Technologies": <Wrench className="w-6 h-6" />
  };

  const levelColors = {
    "Advanced": "bg-primary text-background",
    "Intermediate": "bg-primary/20 text-primary border border-primary/30",
    "Familiar": "bg-backgroundTertiary text-textSecondary border border-border"
  };

  return (
    <Section id="skills">
      <div className="space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold text-text">
            Technical <span className="text-primary">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto"></div>
          <p className="text-lg text-textSecondary max-w-2xl mx-auto">
            A comprehensive toolkit for building scalable, modern applications
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.skills.groups.map((group, index) => (
            <Card key={index} className="space-y-6" hover={true}>
              {/* Category Header */}
              <div className="flex items-center gap-3 pb-4 border-b border-border">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  {categoryIcons[group.category] || <Code className="w-6 h-6" />}
                </div>
                <h3 className="font-semibold text-text text-lg">{group.category}</h3>
              </div>

              {/* Skills List */}
              <div className="space-y-3">
                {group.items.map((skill, skillIndex) => (
                  <div key={skillIndex} className="flex items-center justify-between">
                    <span className="text-textSecondary font-medium">{skill.name}</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${levelColors[skill.level]}`}>
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* Skills Summary */}
        <Card glass={true} className="p-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">{content.skills.groups.reduce((acc, group) => acc + group.items.length, 0)}+</div>
              <div className="text-textSecondary">Technical Skills</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">{content.skills.groups.length}</div>
              <div className="text-textSecondary">Skill Categories</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">
                {content.skills.groups.reduce((acc, group) => 
                  acc + group.items.filter(item => item.level === 'Advanced').length, 0
                )}
              </div>
              <div className="text-textSecondary">Advanced Skills</div>
            </div>
          </div>
        </Card>
      </div>
    </Section>
  );
};

export default Skills;