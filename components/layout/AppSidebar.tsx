import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarHeader,
    SidebarFooter,
} from "@/components/ui/sidebar";
import {
    Settings,
    Phone,
    Users,
    Voicemail,
    Activity,
    FileJson,
    FolderOpen,
    Save,
    Plus,
    Volume2,
    Menu,
    PhoneForwarded,
    MessageSquare,
    Clock,
    PhoneCall,
    Music
} from "lucide-react";
import { useStore } from "@/lib/store";
import { saveProjectToFile, loadProjectFromFile, exportConfigsToZip } from "@/lib/file-utils";
import { ConfigViewerDialog } from "@/components/config/ConfigViewerDialog";
import { useState, useRef } from "react";

const pbxItems = [
    {
        title: "Extensions",
        url: "/config/extensions",
        icon: PhoneForwarded,
    },
    {
        title: "PJSIP Endpoints",
        url: "/config/pjsip",
        icon: Phone,
    },
    {
        title: "Queues",
        url: "/config/queues",
        icon: Users,
    },
    {
        title: "IVR Menus",
        url: "/config/ivr",
        icon: Menu,
    },
    {
        title: "Ring Groups",
        url: "/config/ringgroups",
        icon: PhoneCall,
    },
    {
        title: "Time Conditions",
        url: "/config/timeconditions",
        icon: Clock,
    },
    {
        title: "Announcements",
        url: "/config/announcements",
        icon: MessageSquare,
    },
    {
        title: "Voicemail",
        url: "/config/voicemail",
        icon: Voicemail,
    },
];

const systemItems = [
    {
        title: "Call Flow",
        url: "/",
        icon: Activity,
    },
    {
        title: "Music on Hold",
        url: "/config/musiconhold",
        icon: Music,
    },
    {
        title: "Sound Manager",
        url: "/config/sounds",
        icon: Volume2,
    },
    {
        title: "Manager (AMI)",
        url: "/config/manager",
        icon: Settings,
    },
];

export function AppSidebar() {
    const store = useStore();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [showConfigViewer, setShowConfigViewer] = useState(false);

    const handleSave = () => {
        saveProjectToFile(store);
    };

    const handleLoadClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            try {
                const newState = await loadProjectFromFile(file);
                store.loadProject(newState);
            } catch (error) {
                console.error("Failed to load project", error);
                alert("Failed to load project file.");
            }
        }
    };

    const handleExport = () => {
        exportConfigsToZip(store);
    };

    const handleNewProject = () => {
        if (confirm("Are you sure? Unsaved changes will be lost.")) {
            const name = prompt("Enter project name:", "New Project");
            if (name) {
                store.resetProject();
                store.setProjectMeta({ name });
            }
        }
    };

    return (
        <Sidebar>
            <SidebarHeader className="p-4">
                <a href="/" className="hover:opacity-80 transition-opacity">
                    <h2 className="text-xl font-bold text-primary-foreground">PBX Builder</h2>
                </a>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>PBX Features</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {pbxItems.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild>
                                        <a href={item.url}>
                                            <item.icon />
                                            <span>{item.title}</span>
                                        </a>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>

                <SidebarGroup>
                    <SidebarGroupLabel>System</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {systemItems.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild>
                                        <a href={item.url}>
                                            <item.icon />
                                            <span>{item.title}</span>
                                        </a>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>

                <SidebarGroup>
                    <SidebarGroupLabel>Project</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton onClick={handleNewProject}>
                                    <Plus />
                                    <span>New Project</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton onClick={handleSave}>
                                    <Save />
                                    <span>Save Project</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton onClick={handleLoadClick}>
                                    <FolderOpen />
                                    <span>Load Project</span>
                                </SidebarMenuButton>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleFileChange}
                                    className="hidden"
                                    accept=".json"
                                />
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton onClick={() => setShowConfigViewer(true)}>
                                    <FileJson />
                                    <span>View Configs</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton onClick={handleExport}>
                                    <FolderOpen />
                                    <span>Export Configs</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="p-4 text-xs text-muted-foreground">
                v1.0.0
            </SidebarFooter>
            <ConfigViewerDialog open={showConfigViewer} onOpenChange={setShowConfigViewer} />
        </Sidebar>
    );
}
