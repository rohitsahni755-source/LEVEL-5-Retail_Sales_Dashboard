import { BarChart3, Building2, BookOpen, GraduationCap } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white shadow-xl relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-4">
            <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm border border-white/20">
              <Building2 className="h-8 w-8 text-amber-400" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Sysslan IT Solutions</h1>
              <p className="text-blue-200 text-sm flex items-center">
                <GraduationCap className="h-3 w-3 mr-1" />
                Power BI Internship Program
              </p>
            </div>
          </div>
          <div className="hidden sm:flex items-center space-x-6">
            <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm border border-white/10">
              <BookOpen className="h-4 w-4 text-amber-400" />
              <span className="text-sm">Interactive Tutorial</span>
            </div>
            <div className="flex items-center space-x-3">
              <BarChart3 className="h-6 w-6 text-amber-400" />
              <div className="text-right">
                <span className="font-semibold text-lg block leading-tight">Power BI Training</span>
                <span className="text-xs text-blue-300">All 5 Levels Available</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
