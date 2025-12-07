"use client";

import { CallFlowVisualization } from "@/components/dialplan/CallFlowVisualization";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Users, Clock, MessageSquare, PhoneCall, PhoneForwarded, Info, ArrowRight, Menu } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useStore } from "@/lib/store";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const legendItems = [
  { icon: Phone, label: "IVR Menu", color: "#3b82f6" },
  { icon: Users, label: "Queue", color: "#10b981" },
  { icon: MessageSquare, label: "Announcement", color: "#f59e0b" },
  { icon: Clock, label: "Time Condition", color: "#8b5cf6" },
  { icon: PhoneCall, label: "Ring Group", color: "#ec4899" },
  { icon: PhoneForwarded, label: "Extension", color: "#6366f1" },
];

const onboardingSteps = [
  {
    title: "Extensions",
    description: "Create internal extensions for your users.",
    icon: PhoneForwarded,
    href: "/config/extensions",
    color: "text-indigo-500",
  },
  {
    title: "PJSIP Endpoints",
    description: "Configure SIP endpoints for softphones and devices.",
    icon: Phone,
    href: "/config/pjsip",
    color: "text-blue-500",
  },
  {
    title: "IVR Menus",
    description: "Set up auto-attendants and menu options.",
    icon: Menu,
    href: "/config/ivr",
    color: "text-blue-500",
  },
  {
    title: "Queues",
    description: "Manage call queues for support or sales teams.",
    icon: Users,
    href: "/config/queues",
    color: "text-emerald-500",
  },
  {
    title: "Ring Groups",
    description: "Ring multiple extensions simultaneously.",
    icon: PhoneCall,
    href: "/config/ringgroups",
    color: "text-pink-500",
  },
];

export default function Home() {
  const { configs } = useStore();

  // specific configs that contribute to the call flow
  const flowConfigs = [
    configs.ivr,
    configs.queues,
    configs.announcements,
    configs.timeconditions,
    configs.ringgroups,
    configs.extensions,
  ];

  const hasConfig = flowConfigs.some((config) => config && config.sections.length > 0);

  if (!hasConfig) {
    return (
      <div className="p-8 max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-primary">Welcome to Asterisk Config Builder</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get started by setting up your PBX components. Once you configured a few items,
            this page will transform into a visual call flow diagram.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {onboardingSteps.map((step) => {
            const Icon = step.icon;
            return (
              <Link key={step.title} href={step.href}>
                <Card className="h-full hover:shadow-lg transition-all cursor-pointer border-2 hover:border-primary/20">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-lg bg-muted ${step.color}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <CardTitle className="text-xl">{step.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{step.description}</p>
                    <div className="flex items-center text-sm font-medium text-primary">
                      Get Started <ArrowRight className="ml-2 h-4 w-4" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        <div className="mt-12 p-6 bg-muted/30 rounded-xl border border-dashed text-center">
          <h3 className="text-lg font-semibold mb-2">Already have a configuration?</h3>
          <p className="text-muted-foreground mb-4">
            You can load an existing project file to restore your settings.
          </p>
          <div className="text-sm text-muted-foreground">
            Use the <span className="font-semibold">Load Project</span> option in the sidebar.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Call Flow Visualization</h1>
        <p className="text-muted-foreground mt-2">
          Auto-generated diagram showing how calls flow through your configured items
        </p>
      </div>

      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          This diagram is automatically generated from your configured IVRs, Queues, Announcements, Time Conditions, and Ring Groups.
          Configure items in their respective sections to see them appear here.
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle>Legend</CardTitle>
          <CardDescription>Node types in the call flow diagram</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {legendItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-2">
                  <div
                    className="p-2 rounded border-2"
                    style={{ borderColor: item.color }}
                  >
                    <Icon className="h-4 w-4" style={{ color: item.color }} />
                  </div>
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Call Flow Diagram</CardTitle>
          <CardDescription>
            Interactive visualization of your call routing configuration
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CallFlowVisualization />
        </CardContent>
      </Card>
    </div>
  );
}
