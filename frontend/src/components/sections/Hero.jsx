import React from 'react';
import { ArrowDown, Download, MapPin, Mail, Phone } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { mockApi } from '../../data/mockData';
import { useToast } from '../../hooks/use-toast';
import Section from '../common/Section';

const Hero = () => {
  const { toast } = useToast();

  const handleResumeDownload = async () => {
    try {
      const response = await mockApi.downloadResume();
      if (response.success) {
        // In real implementation, this would trigger download
        toast({
          title: "Download Started",
          description: "Your resume is downloading...",
        });
      } else {
        toast({
          title: "Download Unavailable",
          description: response.message,
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "There was an error downloading the resume.",
        variant: "destructive",
      });
    }
  };

  return (
    <Section id="hero" className="min-h-screen flex items-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-backgroundSecondary to-background"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-primary/3 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                <span className="text-text">{siteConfig.name.split(' ')[0]}</span>
                <br />
                <span className="text-primary">{siteConfig.name.split(' ')[1]}</span>
              </h1>
              
              <h2 className="text-xl lg:text-2xl text-primary font-semibold">
                {siteConfig.role}
              </h2>
              
              <p className="text-lg text-textSecondary leading-relaxed max-w-2xl">
                {siteConfig.tagline}
              </p>
            </div>

            {/* Quick Contact Info */}
            <div className="flex flex-wrap gap-6 text-textMuted">
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span className="text-sm">{siteConfig.location.split(',')[0]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <a href={`mailto:${siteConfig.email}`} className="text-sm hover:text-primary transition-colors">
                  {siteConfig.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <a href={`tel:${siteConfig.phone}`} className="text-sm hover:text-primary transition-colors">
                  {siteConfig.phone}
                </a>
              </div>
            </div>

            {/* CTA Button */}
            <div className="flex gap-4">
              <button
                onClick={handleResumeDownload}
                className="inline-flex items-center gap-2 bg-primary text-background px-8 py-4 rounded-xl font-semibold text-lg hover:bg-primaryHover transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-primary/25"
              >
                <Download size={20} />
                {siteConfig.ctas.resumeText}
              </button>
              
              <a
                href="#about"
                className="inline-flex items-center gap-2 border-2 border-primary text-primary px-8 py-4 rounded-xl font-semibold text-lg hover:bg-primary hover:text-background transition-all duration-300"
              >
                Learn More
                <ArrowDown size={20} />
              </a>
            </div>

            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary px-4 py-2 rounded-full text-sm">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              Available for opportunities
            </div>
          </div>

          {/* Right Side - Profile Image Placeholder */}
          <div className="hidden lg:block">
            <div className="relative">
              {/* Profile Image Placeholder */}
              <div className="w-96 h-96 mx-auto bg-backgroundTertiary border-2 border-dashed border-border rounded-2xl flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-24 h-24 bg-primary/10 rounded-full mx-auto flex items-center justify-center">
                    <div className="w-12 h-12 bg-primary/20 rounded-full"></div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-textMuted font-medium">Profile Image</p>
                    <p className="text-textMuted text-sm">Add your professional photo here</p>
                  </div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary rounded-full opacity-20"></div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-primary rounded-full opacity-10"></div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-textMuted rounded-full flex justify-center">
            <div className="w-1 h-3 bg-textMuted rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Hero;