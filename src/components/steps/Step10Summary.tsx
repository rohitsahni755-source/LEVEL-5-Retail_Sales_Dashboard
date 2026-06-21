import React from 'react';
import { CheckCircle, Award, ArrowRight, Star, Trophy, Sparkles } from 'lucide-react';
import { sampleDataset, dataQualityIssues, columnMappings } from '../../data/sampleDataset';

const Step10Summary: React.FC = () => {
  const achievements = [
    { label: "Dataset Imported", icon: "✓", color: "green" },
    { label: "Columns Explored", icon: "✓", color: "green" },
    { label: "Quality Issues Found", icon: dataQualityIssues.length, color: "amber" },
    { label: "Columns Renamed", icon: columnMappings.filter(c => c.original !== c.renamed).length, color: "blue" },
    { label: "Data Types Set", icon: "✓", color: "green" },
    { label: "Documentation Created", icon: "✓", color: "green" },
  ];

  const nextLevelTasks = [
    "Remove duplicate records from the dataset",
    "Handle missing/null values appropriately",
    "Standardize text values (proper case for Region, Store Name)",
    "Fix invalid date formats to YYYY-MM-DD",
    "Create calculated columns if needed",
    "Validate data relationships",
    "Apply data transformations in Power Query",
    "Create a clean, analysis-ready dataset"
  ];

  return (
    <div className="space-y-8">
      {/* Header with Celebration */}
      <div className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 rounded-2xl p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-20">
          <Trophy className="h-40 w-40" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center space-x-4 mb-4">
            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
              <Award className="h-10 w-10" />
            </div>
            <div>
              <h2 className="text-3xl font-bold">Level 1 Complete!</h2>
              <p className="text-green-100">Data Understanding & Import</p>
            </div>
          </div>
          <p className="text-lg text-green-50 max-w-2xl">
            Congratulations! You have successfully completed Level 1 of the Power BI internship project. You've imported the dataset, explored its structure, identified quality issues, and organized your work professionally.
          </p>
        </div>
        <Sparkles className="absolute bottom-4 right-4 h-6 w-6 text-yellow-300 animate-pulse" />
      </div>

      {/* Achievement Summary */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Star className="h-5 w-5 mr-2 text-amber-500" />
          Your Achievements
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {achievements.map((achievement, index) => (
            <div key={index} className={`bg-${achievement.color}-50 rounded-xl p-4 text-center border border-${achievement.color}-200`}>
              <div className={`text-2xl font-bold text-${achievement.color}-600 mb-1`}>
                {achievement.icon}
              </div>
              <p className="text-xs text-gray-600">{achievement.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <p className="text-4xl font-bold">{sampleDataset.length}</p>
          <p className="text-blue-100 mt-1">Rows Imported</p>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <p className="text-4xl font-bold">10</p>
          <p className="text-purple-100 mt-1">Columns Analyzed</p>
        </div>
        <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-6 text-white">
          <p className="text-4xl font-bold">{dataQualityIssues.length}</p>
          <p className="text-amber-100 mt-1">Issues Identified</p>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
          <p className="text-4xl font-bold">100%</p>
          <p className="text-green-100 mt-1">Level Complete</p>
        </div>
      </div>

      {/* Expected Outcomes Checklist */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Expected Outcomes Achieved</h3>
        <div className="grid md:grid-cols-2 gap-3">
          {[
            "Successfully imported retail sales dataset",
            "Clear understanding of dataset structure",
            "Identified all data quality issues",
            "Standardized column names for readability",
            "Correct data types assigned to all columns",
            "Project organized professionally"
          ].map((outcome, index) => (
            <div key={index} className="flex items-center space-x-3 bg-white rounded-lg p-3 shadow-sm">
              <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
              <span className="text-sm text-gray-700">{outcome}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Next Level Preview */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-200">
        <div className="flex items-center space-x-3 mb-4">
          <ArrowRight className="h-6 w-6 text-indigo-600" />
          <h3 className="text-lg font-semibold text-gray-800">Coming Up: Level 2 – Data Cleaning & Preparation</h3>
        </div>
        <p className="text-gray-600 mb-4">In the next level, you will clean and prepare the data for analysis by addressing all identified quality issues.</p>
        
        <div className="grid md:grid-cols-2 gap-3">
          {nextLevelTasks.map((task, index) => (
            <div key={index} className="flex items-start space-x-3 bg-white/60 rounded-lg p-3">
              <span className="flex-shrink-0 w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xs font-medium">
                {index + 1}
              </span>
              <span className="text-sm text-gray-700">{task}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Final Notes */}
      <div className="bg-blue-900 rounded-2xl p-6 text-white">
        <div className="flex items-center space-x-3 mb-4">
          <div className="bg-blue-800 p-2 rounded-lg">
            <Award className="h-6 w-6 text-amber-400" />
          </div>
          <div>
            <h3 className="font-semibold">Sysslan IT Solutions</h3>
            <p className="text-blue-300 text-sm">Power BI Internship Program</p>
          </div>
        </div>
        <p className="text-blue-100 text-sm">
          You're now ready to proceed to Level 2. Make sure to save your work, including the Power BI file (.pbix), all screenshots, and documentation before moving forward. Great job on completing Level 1!
        </p>
      </div>
    </div>
  );
};

export default Step10Summary;
