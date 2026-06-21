import { 
  Database, FileSpreadsheet, Search, Settings, CheckCircle, FileText, Camera, FolderTree,
  AlertTriangle, Type, FolderOpen, Copy, Calendar, Calculator, Shield, ClipboardCheck,
  Sparkles, BarChart3, BarChart2, Table, Paintbrush, Palette, MessageSquare, LayoutGrid,
  Filter, Target, TrendingUp, MousePointerClick, Zap, Layout, FileDown, Presentation
} from 'lucide-react';

interface SidebarProps {
  activeStep: number;
  setActiveStep: (step: number) => void;
  currentLevel: number;
  setCurrentLevel: (level: number) => void;
}

const level1Steps = [
  { id: 1, title: "Project Setup", icon: Settings },
  { id: 2, title: "Import Dataset", icon: Database },
  { id: 3, title: "Explore Columns", icon: FileSpreadsheet },
  { id: 4, title: "Data Quality Check", icon: AlertTriangle },
  { id: 5, title: "Rename Columns", icon: Type },
  { id: 6, title: "Assign Data Types", icon: Search },
  { id: 7, title: "Quality Notes", icon: FileText },
  { id: 8, title: "Screenshots", icon: Camera },
  { id: 9, title: "Project Structure", icon: FolderTree },
  { id: 10, title: "Summary", icon: CheckCircle },
];

const level2Steps = [
  { id: 1, title: "Open Project", icon: FolderOpen },
  { id: 2, title: "Remove Duplicates", icon: Copy },
  { id: 3, title: "Handle Missing Values", icon: AlertTriangle },
  { id: 4, title: "Standardize Text", icon: Type },
  { id: 5, title: "Fix Date Formats", icon: Calendar },
  { id: 6, title: "Verify Data Types", icon: Search },
  { id: 7, title: "Calculated Column", icon: Calculator },
  { id: 8, title: "Data Validation", icon: Shield },
  { id: 9, title: "Documentation", icon: ClipboardCheck },
  { id: 10, title: "Screenshots", icon: Camera },
  { id: 11, title: "Summary", icon: Sparkles },
];

const level3Steps = [
  { id: 1, title: "Open Project", icon: FolderOpen },
  { id: 2, title: "Create Report Page", icon: FileText },
  { id: 3, title: "Bar Chart", icon: BarChart3 },
  { id: 4, title: "Column Chart", icon: BarChart2 },
  { id: 5, title: "Table Visual", icon: Table },
  { id: 6, title: "Format Visuals", icon: Paintbrush },
  { id: 7, title: "Color Palette", icon: Palette },
  { id: 8, title: "Tooltips", icon: MessageSquare },
  { id: 9, title: "Layout", icon: LayoutGrid },
  { id: 10, title: "Screenshots", icon: Camera },
  { id: 11, title: "Summary", icon: Sparkles },
];

const level4Steps = [
  { id: 1, title: "Open Project", icon: FolderOpen },
  { id: 2, title: "Create Page", icon: FileText },
  { id: 3, title: "Add Slicers", icon: Filter },
  { id: 4, title: "KPI Cards", icon: Target },
  { id: 5, title: "Top Products Chart", icon: BarChart3 },
  { id: 6, title: "Sales Trend", icon: TrendingUp },
  { id: 7, title: "Visual Interactions", icon: MousePointerClick },
  { id: 8, title: "Enhanced Tooltips", icon: MessageSquare },
  { id: 9, title: "Formatting", icon: Paintbrush },
  { id: 10, title: "Screenshots", icon: Camera },
  { id: 11, title: "Summary", icon: Zap },
];

const level5Steps = [
  { id: 1, title: "Open Project", icon: FolderOpen },
  { id: 2, title: "Dashboard Layout", icon: Layout },
  { id: 3, title: "KPI Section", icon: Target },
  { id: 4, title: "Charts Section", icon: BarChart3 },
  { id: 5, title: "Table & Slicers", icon: Filter },
  { id: 6, title: "Apply Theme", icon: Palette },
  { id: 7, title: "Verify Interactions", icon: MousePointerClick },
  { id: 8, title: "Data Validation", icon: Shield },
  { id: 9, title: "Export PDF", icon: FileDown },
  { id: 10, title: "Screenshots", icon: Camera },
  { id: 11, title: "Final Summary", icon: Presentation },
];

const Sidebar: React.FC<SidebarProps> = ({ activeStep, setActiveStep, currentLevel, setCurrentLevel }) => {
  const getSteps = () => {
    switch (currentLevel) {
      case 1: return level1Steps;
      case 2: return level2Steps;
      case 3: return level3Steps;
      case 4: return level4Steps;
      case 5: return level5Steps;
      default: return level1Steps;
    }
  };

  const steps = getSteps();
  const maxSteps = steps.length;

  const getLevelColor = () => {
    switch (currentLevel) {
      case 1: return 'blue';
      case 2: return 'emerald';
      case 3: return 'violet';
      case 4: return 'rose';
      case 5: return 'sky';
      default: return 'blue';
    }
  };

  const levelColor = getLevelColor();

  const getLevelName = () => {
    switch (currentLevel) {
      case 1: return 'Data Understanding & Import';
      case 2: return 'Data Cleaning & Preparation';
      case 3: return 'Basic Visualizations';
      case 4: return 'Interactivity & Insights';
      case 5: return 'Final Dashboard & Presentation';
      default: return '';
    }
  };

  return (
    <aside className="w-72 bg-white border-r border-gray-200 shadow-lg overflow-y-auto flex-shrink-0">
      <div className="p-6">
        {/* Level Selector */}
        <div className="mb-6">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Select Level</p>
          <div className="grid grid-cols-5 gap-1">
            {[1, 2, 3, 4, 5].map((level) => {
              const colors = ['blue', 'emerald', 'violet', 'rose', 'sky'];
              const color = colors[level - 1];
              return (
                <button
                  key={level}
                  onClick={() => { setCurrentLevel(level); setActiveStep(1); }}
                  className={`py-2 px-1 rounded-lg text-xs font-medium transition-all ${
                    currentLevel === level
                      ? `bg-${color}-600 text-white shadow-lg`
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  L{level}
                </button>
              );
            })}
          </div>
        </div>

        {/* Level Title */}
        <div className="mb-6 pb-4 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-800">Level {currentLevel}</h2>
          <p className="text-sm text-gray-500">{getLevelName()}</p>
          <div className="mt-2 flex items-center text-xs text-gray-400">
            <span>Step {activeStep} of {maxSteps}</span>
            <span className="mx-2">•</span>
            <span>{Math.round((activeStep / maxSteps) * 100)}% complete</span>
          </div>
        </div>
        
        {/* Steps Navigation */}
        <nav className="space-y-2">
          {steps.map((step) => {
            const Icon = step.icon;
            const isActive = activeStep === step.id;
            const isCompleted = activeStep > step.id;
            return (
              <button
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? `bg-${levelColor}-600 text-white shadow-lg shadow-${levelColor}-200`
                    : isCompleted
                    ? 'bg-green-50 text-green-700 hover:bg-green-100'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <div className={`flex-shrink-0 ${isCompleted && !isActive ? 'text-green-500' : ''}`}>
                  {isCompleted && !isActive ? <CheckCircle className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                </div>
                <span className="text-sm font-medium">{step.title}</span>
              </button>
            );
          })}
        </nav>

        {/* Level Status */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Progress</p>
          <div className="space-y-2">
            {[
              { level: 1, name: "Level 1" },
              { level: 2, name: "Level 2" },
              { level: 3, name: "Level 3" },
              { level: 4, name: "Level 4" },
              { level: 5, name: "Level 5" },
            ].map((item) => (
              <div key={item.level} className="flex items-center justify-between text-sm">
                <span className="text-gray-500">{item.name}</span>
                <span className={`font-medium text-xs ${
                  item.level < currentLevel ? 'text-green-600'
                  : item.level === currentLevel && activeStep === maxSteps ? 'text-green-600'
                  : item.level === currentLevel ? `text-${levelColor}-600`
                  : 'text-gray-400'
                }`}>
                  {item.level < currentLevel ? '✓ Complete' 
                    : item.level === currentLevel && activeStep === maxSteps ? '✓ Complete'
                    : item.level === currentLevel ? 'In Progress'
                    : 'Upcoming'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
