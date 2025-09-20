import React from 'react';
import { Award, Calendar, Shield, CheckCircle } from 'lucide-react';
import { content } from '../../data/content';
import Section from '../common/Section';
import Card from '../common/Card';

const Certifications = () => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'Active':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'Completed':
        return <Award className="w-5 h-5 text-primary" />;
      default:
        return <Shield className="w-5 h-5 text-textSecondary" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return 'bg-green-400/10 text-green-400 border-green-400/30';
      case 'Completed':
        return 'bg-primary/10 text-primary border-primary/30';
      default:
        return 'bg-backgroundTertiary text-textSecondary border-border';
    }
  };

  return (
    <Section id="certifications" background="secondary">
      <div className="space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold text-text">
            <span className="text-primary">Certifications</span> & Training
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto"></div>
          <p className="text-lg text-textSecondary max-w-2xl mx-auto">
            Continuous learning and professional development in cloud technologies and software development
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.certifications.map((cert, index) => (
            <Card key={index} className="space-y-6 relative overflow-hidden" hover={true}>
              {/* Status indicator */}
              <div className="absolute top-4 right-4">
                {getStatusIcon(cert.status)}
              </div>

              {/* Certification Header */}
              <div className="space-y-4">
                <div className="p-3 bg-primary/10 rounded-lg w-fit">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-bold text-text text-lg leading-tight">
                    {cert.title}
                  </h3>
                  <p className="text-primary font-semibold">{cert.issuer}</p>
                </div>
              </div>

              {/* Certification Details */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-textSecondary">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">Valid till: {cert.validTill}</span>
                </div>

                {cert.validationNo && (
                  <div className="p-3 bg-backgroundTertiary rounded-lg">
                    <p className="text-xs text-textMuted mb-1">Validation Number</p>
                    <p className="text-sm font-mono text-textSecondary break-all">
                      {cert.validationNo}
                    </p>
                  </div>
                )}

                {/* Status Badge */}
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold border ${getStatusColor(cert.status)}`}>
                  {getStatusIcon(cert.status)}
                  {cert.status}
                </div>
              </div>

              {/* Decorative element */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary/50 via-primary to-primary/50"></div>
            </Card>
          ))}
        </div>

        {/* Achievement Summary */}
        <Card glass={true} className="p-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">{content.certifications.length}</div>
              <div className="text-textSecondary">Total Certifications</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">
                {content.certifications.filter(cert => cert.status === 'Active').length}
              </div>
              <div className="text-textSecondary">Active Certifications</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">
                {content.certifications.filter(cert => cert.issuer.includes('AWS')).length}
              </div>
              <div className="text-textSecondary">AWS Certifications</div>
            </div>
          </div>
        </Card>
      </div>
    </Section>
  );
};

export default Certifications;