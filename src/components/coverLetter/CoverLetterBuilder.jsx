import React, { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { ModernTemplate, MinimalTemplate } from './CoverLetterTemplates';
import { generateCoverLetter } from '../../config/gemini';
import ExportOptions from '../resume/ExportOptions';
import { motion } from 'framer-motion';
import { FaUser, FaBriefcase, FaBuilding, FaInfoCircle, FaMagic, FaDownload } from 'react-icons/fa';

const templates = {
  modern: ModernTemplate,
  minimal: MinimalTemplate,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1
  }
};

const FormCard = ({ children, title, icon: Icon }) => (
  <motion.div
    variants={itemVariants}
    className="glass-panel border-white/10 rounded-3xl p-6 relative overflow-hidden"
  >
    <div className="flex items-center space-x-4 mb-6">
      <div className="bg-amber-500/10 p-3 rounded-xl border border-amber-500/20">
        <Icon className="h-5 w-5 text-amber-300" />
      </div>
      <h3 className="text-xl font-bold text-white font-serif-editorial">{title}</h3>
    </div>
    {children}
  </motion.div>
);

export default function CoverLetterBuilder() {
  const [template, setTemplate] = useState('modern');
  const [isGenerating, setIsGenerating] = useState(false);
  const [coverLetterData, setCoverLetterData] = useState({
    personalInfo: {},
    recipientName: '',
    companyName: '',
    companyAddress: '',
    content: '',
  });
  
  const componentRef = useRef();
  const { register, handleSubmit, watch } = useForm();

  const handleGenerate = async (data) => {
    setIsGenerating(true);
    try {
      const generatedContent = await generateCoverLetter({
        jobTitle: data.jobTitle,
        companyName: data.companyName,
        industry: data.industry,
        keySkills: data.keySkills,
        experienceLevel: data.experienceLevel,
        achievements: data.achievements,
        companyInfo: data.companyInfo,
      });

      setCoverLetterData({
        personalInfo: {
          name: data.name,
          email: data.email,
          phone: data.phone,
          location: data.location,
        },
        recipientName: data.recipientName,
        companyName: data.companyName,
        companyAddress: data.companyAddress,
        content: generatedContent,
      });
    } catch (error) {
      console.error('Error generating cover letter:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const inputClasses = "mt-1 block w-full bg-slate-950/40 border-white/5 rounded-2xl focus:outline-none focus:ring-1 focus:ring-amber-300 focus:border-amber-300 text-white placeholder-slate-500 text-sm font-light py-3 px-4";
  const labelClasses = "block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2";

  const TemplateComponent = templates[template];

  return (
    <div className="min-h-screen bg-[#040711] py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 -left-10 w-96 h-96 bg-amber-500/5 rounded-full filter blur-[120px] pointer-events-none" />
        <div className="absolute bottom-20 -right-10 w-96 h-96 bg-blue-600/5 rounded-full filter blur-[120px] pointer-events-none" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto relative z-10"
      >
        {/* Header Section */}
        <motion.div variants={itemVariants} className="mb-10 text-left">
          <h1 className="text-4xl font-extrabold text-white sm:text-5xl mb-4 tracking-tight font-serif-editorial">
            Create Your <span className="text-gold-gradient italic font-normal">Cover Letter</span>
          </h1>
          <p className="text-lg text-slate-300 font-light">
            Craft a compelling cover letter with our AI-powered assistant
          </p>
        </motion.div>

        {/* Template Selection */}
        <motion.div variants={itemVariants} className="mb-10 text-left">
          <div className="glass-panel border-white/10 rounded-3xl p-6">
            <h3 className="text-lg font-bold text-white mb-4 font-serif-editorial">Choose Template Style</h3>
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(templates).map(([key]) => (
                <motion.button
                  key={key}
                  onClick={() => setTemplate(key)}
                  className={`py-3 px-4 rounded-full text-xs font-bold uppercase tracking-wider border transition-all duration-200 ${
                    template === key
                      ? 'border-amber-300 bg-amber-500/10 text-amber-200'
                      : 'border-white/5 bg-white/5 hover:border-white/10 hover:bg-white/10 text-slate-400 hover:text-white'
                  }`}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Editor Section */}
          <div className="space-y-6">
            <form onSubmit={handleSubmit(handleGenerate)} className="space-y-6">
              <FormCard title="Personal Information" icon={FaUser}>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClasses}>Full Name</label>
                      <input type="text" {...register('name')} className={inputClasses} placeholder="John Doe" />
                    </div>
                    <div>
                      <label className={labelClasses}>Email</label>
                      <input type="email" {...register('email')} className={inputClasses} placeholder="john@example.com" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClasses}>Phone</label>
                      <input type="tel" {...register('phone')} className={inputClasses} placeholder="+1 (555) 123-4567" />
                    </div>
                    <div>
                      <label className={labelClasses}>Location</label>
                      <input type="text" {...register('location')} className={inputClasses} placeholder="City, State" />
                    </div>
                  </div>
                </div>
              </FormCard>

              <FormCard title="Job Details" icon={FaBriefcase}>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClasses}>Job Title</label>
                      <input type="text" {...register('jobTitle')} className={inputClasses} placeholder="Software Engineer" />
                    </div>
                    <div>
                      <label className={labelClasses}>Company Name</label>
                      <input type="text" {...register('companyName')} className={inputClasses} placeholder="Tech Company Inc." />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClasses}>Recipient Name (optional)</label>
                      <input type="text" {...register('recipientName')} className={inputClasses} placeholder="Mr. John Smith" />
                    </div>
                    <div>
                      <label className={labelClasses}>Company Address</label>
                      <input type="text" {...register('companyAddress')} className={inputClasses} placeholder="123 Company St, City, State" />
                    </div>
                  </div>
                </div>
              </FormCard>

              <FormCard title="Additional Information" icon={FaInfoCircle}>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClasses}>Industry</label>
                      <input type="text" {...register('industry')} className={inputClasses} placeholder="Technology, Healthcare, Finance" />
                    </div>
                    <div>
                      <label className={labelClasses}>Key Skills</label>
                      <input type="text" {...register('keySkills')} className={inputClasses} placeholder="Project Management, React.js" />
                    </div>
                  </div>
                  <div>
                    <label className={labelClasses}>Experience Level</label>
                    <select {...register('experienceLevel')} className={inputClasses}>
                      <option value="entry">Entry Level</option>
                      <option value="mid">Mid Level</option>
                      <option value="senior">Senior Level</option>
                      <option value="executive">Executive Level</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClasses}>Notable Achievements</label>
                    <textarea {...register('achievements')} rows={3} className={inputClasses} 
                      placeholder="List your relevant achievements..." />
                  </div>
                  <div>
                    <label className={labelClasses}>Company Research</label>
                    <textarea {...register('companyInfo')} rows={3} className={inputClasses}
                      placeholder="What interests you about this company? Any recent news or developments?" />
                  </div>
                </div>
              </FormCard>

              <motion.div variants={itemVariants} className="flex justify-between items-center">
                <motion.button
                  type="submit"
                  className={`inline-flex items-center space-x-2 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                    isGenerating
                      ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-white/5'
                      : 'bg-gradient-to-r from-amber-100 to-amber-300 hover:from-amber-200 hover:to-amber-400 text-slate-950 shadow-lg shadow-amber-500/10'
                  }`}
                  disabled={isGenerating}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  {isGenerating ? (
                    <>
                      <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Generating...</span>
                    </>
                  ) : (
                    <>
                      <FaMagic className="h-4 w-4" />
                      <span>Generate Cover Letter</span>
                    </>
                  )}
                </motion.button>

                <ExportOptions 
                  resumeData={coverLetterData}
                  componentRef={componentRef}
                />
              </motion.div>
            </form>
          </div>

          {/* Preview Section */}
          <motion.div
            variants={itemVariants}
            className="glass-panel border-white/10 rounded-3xl overflow-hidden shadow-2xl self-start"
          >
            <div className="p-5 border-b border-white/5 flex justify-between items-center bg-slate-950/40">
              <h3 className="text-lg font-bold text-white font-serif-editorial">Live Print Sheet</h3>
              <div className="flex items-center space-x-2 text-slate-400 text-xs font-mono">
                <FaDownload className="h-4 w-4 text-amber-200" />
                <span className="uppercase tracking-wider">A4 Standard</span>
              </div>
            </div>
            <div ref={componentRef} className="p-8 bg-white border-t border-white/5">
              <TemplateComponent data={coverLetterData} />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
