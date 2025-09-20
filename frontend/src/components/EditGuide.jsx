import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Settings, Code, Database, Palette } from 'lucide-react';
import Card from './common/Card';

const EditGuide = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-40 max-w-md">
      <Card className="overflow-hidden">
        <div className="p-4">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full flex items-center justify-between text-left"
          >
            <div className="flex items-center gap-2">
              <Settings className="w-5 h-5 text-primary" />
              <span className="font-semibold text-text">How to Edit Portfolio</span>
            </div>
            {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>
          
          {isOpen && (
            <div className="mt-4 space-y-4 text-sm">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <Code className="w-4 h-4" />
                  <span className="font-medium">Site Configuration</span>
                </div>
                <p className="text-textSecondary pl-6">
                  Edit <code className="bg-backgroundTertiary px-1 rounded">/src/config/siteConfig.js</code> for colors, contact info, and CTAs
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <Database className="w-4 h-4" />
                  <span className="font-medium">Content Data</span>
                </div>
                <p className="text-textSecondary pl-6">
                  Update <code className="bg-backgroundTertiary px-1 rounded">/src/data/content.js</code> for projects, skills, certifications
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <Palette className="w-4 h-4" />
                  <span className="font-medium">Section Visibility</span>
                </div>
                <p className="text-textSecondary pl-6">
                  Toggle sections in <code className="bg-backgroundTertiary px-1 rounded">sectionsConfig.visible</code> and reorder in <code className="bg-backgroundTertiary px-1 rounded">sectionsConfig.order</code>
                </p>
              </div>

              <div className="pt-2 border-t border-border">
                <p className="text-textMuted text-xs">
                  Modular design allows easy customization without breaking layout. Each section is a standalone component.
                </p>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default EditGuide;