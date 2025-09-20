import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Linkedin, ExternalLink } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { mockApi } from '../../data/mockData';
import { useToast } from '../../hooks/use-toast';
import Section from '../common/Section';
import Card from '../common/Card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await mockApi.submitContactForm(formData);
      
      if (response.success) {
        toast({
          title: "Message Sent!",
          description: response.message,
        });
        
        // Reset form
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        });
      } else {
        throw new Error('Submission failed');
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "There was an error sending your message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      label: "Email",
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
      description: "Drop me a line anytime"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      label: "Phone",
      value: siteConfig.phone,
      href: `tel:${siteConfig.phone}`,
      description: "Call for immediate response"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      label: "Location",
      value: siteConfig.location.split(',')[0] + ', ' + siteConfig.location.split(',')[1],
      href: `https://maps.google.com/?q=${encodeURIComponent(siteConfig.location)}`,
      description: "Available for local meetings"
    },
    {
      icon: <Linkedin className="w-6 h-6" />,
      label: "LinkedIn",
      value: siteConfig.linkedin.replace('linkedin.com/in/', ''),
      href: `https://${siteConfig.linkedin}`,
      description: "Let's connect professionally"
    }
  ];

  return (
    <Section id="contact">
      <div className="space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold text-text">
            Get In <span className="text-primary">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto"></div>
          <p className="text-lg text-textSecondary max-w-2xl mx-auto">
            Ready to collaborate? Let's discuss your next project or opportunity
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-text">Contact Information</h3>
              <p className="text-textSecondary leading-relaxed">
                I'm always open to discussing new opportunities, interesting projects, or just having a conversation about technology and innovation.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-4">
              {contactInfo.map((contact, index) => (
                <Card key={index} className="p-6 hover:border-primary/30 transition-all duration-300 group" hover={false}>
                  <a href={contact.href} className="flex items-center gap-4" target={contact.href.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer">
                    <div className="p-3 bg-primary/10 rounded-lg text-primary group-hover:bg-primary group-hover:text-background transition-all duration-300">
                      {contact.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-text group-hover:text-primary transition-colors">
                        {contact.label}
                      </h4>
                      <p className="text-textSecondary font-medium">{contact.value}</p>
                      <p className="text-textMuted text-sm">{contact.description}</p>
                    </div>
                    {contact.href.startsWith('http') && (
                      <ExternalLink className="w-4 h-4 text-textMuted group-hover:text-primary transition-colors" />
                    )}
                  </a>
                </Card>
              ))}
            </div>

            {/* Quick Stats */}
            <Card glass={true} className="p-6">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="space-y-1">
                  <div className="text-2xl font-bold text-primary">24h</div>
                  <div className="text-textSecondary text-sm">Response Time</div>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-bold text-primary">100%</div>
                  <div className="text-textSecondary text-sm">Client Satisfaction</div>
                </div>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="p-8 space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-text">Send a Message</h3>
              <p className="text-textSecondary">
                Fill out the form below and I'll get back to you as soon as possible.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-text">
                    Name *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="bg-backgroundTertiary border-border text-text"
                    placeholder="Your full name"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-text">
                    Email *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="bg-backgroundTertiary border-border text-text"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-text">
                  Subject *
                </label>
                <Input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="bg-backgroundTertiary border-border text-text"
                  placeholder="What's this about?"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-text">
                  Message *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="bg-backgroundTertiary border-border text-text resize-none"
                  placeholder="Tell me about your project, opportunity, or just say hello..."
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-primaryHover text-background font-semibold py-3 px-6 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4 mr-2" />
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </Section>
  );
};

export default Contact;