import React, { useState, useMemo, useContext, useEffect } from 'react';
import Navbar from '../components/Navbar.jsx';
import Select from 'react-select';
import { BsStars } from 'react-icons/bs';
import { HiOutlineCode } from 'react-icons/hi';
import Editor from '@monaco-editor/react';
import { IoCloseSharp, IoCopy } from 'react-icons/io5';
import { PiExportBold } from 'react-icons/pi';
import { ImNewTab } from 'react-icons/im';
import { FiRefreshCcw, FiSearch } from 'react-icons/fi';
import { FaDesktop, FaTabletAlt, FaMobileAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { componentLibrary } from '../components/ComponentLibrary.jsx';
import { ThemeContext } from '../context/ThemeContext.jsx';
import { UIEnginePanel } from '../components/UIEnginePanel.jsx';

const Home = () => {
    const { settings } = useContext(ThemeContext);
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);

    // --- UPDATED: Added React + Tailwind framework ---
    const frameworkOptions = [
        { value: 'html-tailwind', label: 'HTML + Tailwind CSS' },
        { value: 'react-tailwind', label: 'React + Tailwind CSS' },
        { value: 'html-tailwind-js', label: 'HTML + Tailwind + JS' },
        { value: 'html-css', label: 'HTML + CSS' },
        { value: 'html-css-js', label: 'HTML + CSS + JS' },
    ];

    const [outputScreen, setOutputScreen] = useState(false);
    const [tab, setTab] = useState(1);
    const [selectedComponent, setSelectedComponent] = useState(null);
    const [selectedFramework, setSelectedFramework] = useState(frameworkOptions[0]);
    const [code, setCode] = useState("");
    const [isNewTabOpen, setIsNewTabOpen] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);
    const [searchTerm, setSearchTerm] = useState("");
    const [previewSize, setPreviewSize] = useState('100%');
    const [availableFrameworks, setAvailableFrameworks] = useState([]);

    const componentOptions = useMemo(() => {
        if (!searchTerm) {
            return componentLibrary.map(comp => ({ value: comp.id, label: comp.name }));
        }
        return componentLibrary
            .filter(comp => comp.name.toLowerCase().includes(searchTerm.toLowerCase()))
            .map(comp => ({ value: comp.id, label: comp.name }));
    }, [searchTerm]);

    useEffect(() => {
        if (selectedComponent) {
            const component = componentLibrary.find(c => c.id === selectedComponent.value);
            if (component && component.code) {
                // --- UPDATED: Mapping for new framework ---
                const frameworkNameMapping = {
                    'html-css': 'HTML+CSS',
                    'html-tailwind': 'Tailwind CSS',
                    'html-css-js': 'HTML+CSS+JS',
                    'html-tailwind-js': 'Tailwind+JS',
                    'react-tailwind': 'React+Tailwind',
                };
                const frameworks = Object.keys(component.code)
                                       .map(key => frameworkNameMapping[key] || key);
                setAvailableFrameworks(frameworks);
            } else {
                setAvailableFrameworks([]);
            }
        } else {
            setAvailableFrameworks([]);
        }
    }, [selectedComponent]);


    const generateCode = () => {
        if (!selectedComponent) {
            toast.error("Please select a component first.");
            return;
        }
        const component = componentLibrary.find(c => c.id === selectedComponent.value);
        if (!component) {
            toast.error("Selected component not found.");
            return;
        }
        const frameworkCode = component.code[selectedFramework.value];
        if (!frameworkCode) {
            toast.error(`Code for ${selectedFramework.label} is not available for this component.`);
            setCode("");
            setOutputScreen(false);
            return;
        }
        setCode(frameworkCode);
        setOutputScreen(true);
        setTab(1);
    };

    const copyCode = async () => {
        if (!code.trim()) {
            toast.error("There is no code to copy.");
            return;
        }
        try {
            await navigator.clipboard.writeText(code);
            toast.success("Code copied to clipboard!");
        } catch (err) {
            console.error('Failed to copy code: ', err);
            toast.error("Failed to copy code.");
        }
    };

    const downloadFile = () => {
        if (!code.trim()) {
            toast.error("There is no code to download.");
            return;
        }
        // --- UPDATED: Dynamic file extension ---
        const fileExtension = selectedFramework.value.startsWith('react') ? 'jsx' : 'html';
        const fileName = `${selectedComponent.label.replace(/\s+/g, '-')}-by-GenUI.${fileExtension}`;
        
        const blob = new Blob([code], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        toast.success("File download started!");
    };
    
    // --- UPDATED: Dynamic editor language and header ---
    const editorLanguage = selectedFramework.value.startsWith('react') ? 'javascript' : 'html';
    const codeHeader = editorLanguage === 'javascript' ? 'JSX' : 'HTML';


    const selectStyles = {
        control: (base) => ({
            ...base,
            backgroundColor: "var(--primary-bg)",
            borderRadius: "var(--border-radius-base)",
            border: '1px solid var(--border-color)',
            color: "var(--text-color)",
            boxShadow: "none",
            transition: "border-color 0.2s ease",
            "&:hover": { borderColor: "hsl(var(--accent-hsl))" }
        }),
        menu: (base) => ({
            ...base,
            backgroundColor: "var(--secondary-bg)",
            borderRadius: "var(--border-radius-base)",
            color: "var(--text-color)",
            zIndex: 9999
        }),
        option: (base, { isSelected, isFocused }) => ({
            ...base,
            backgroundColor: isSelected ? "hsl(var(--accent-hsl))" : isFocused ? "var(--tertiary-bg)" : "var(--secondary-bg)",
            color: isSelected ? "#fff" : "var(--text-color)",
            borderRadius: "calc(var(--border-radius-base) - 4px)",
            margin: "var(--space-1)",
            width: "calc(100% - var(--space-2))",
            transition: "background-color 0.2s ease",
            "&:active": { backgroundColor: "hsl(var(--accent-hsl) / 0.8)" }
        }),
        singleValue: (base) => ({ ...base, color: "var(--text-color)" }),
        input: (base) => ({ ...base, color: "var(--text-color)" }),
    };

    return (
        <>
            <Navbar onSettingsClick={() => setIsSettingsOpen(true)} />

            <main className="grid grid-cols-1 lg:grid-cols-2 gap-[var(--space-6)] px-[var(--space-4)] sm:px-[var(--space-8)] lg:px-[var(--space-16)]">
                
                <div className="w-full py-[var(--space-6)] rounded-ui bg-[var(--secondary-bg)] mt-5 px-[var(--space-6)] border border-[var(--border-color)]">
                    <h3 className='text-2xl font-semibold sp-text'>UI Component Library</h3>
                    <p className='text-[var(--text-color)] opacity-70 mt-2'>Select a component to get high-quality code instantly.</p>

                    <p className='text-sm font-bold mt-5 mb-2 opacity-80'>SEARCH COMPONENTS</p>
                    <div className="relative">
                        <FiSearch className="absolute top-1/2 left-3 -translate-y-1/2 text-[var(--text-color)] opacity-50" />
                        <input
                            type="text"
                            placeholder="Search for a component..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 rounded-ui bg-[var(--primary-bg)] border border-[var(--border-color)] text-[var(--text-color)] placeholder:opacity-50 outline-none focus:ring-2 focus:ring-accent transition-all"
                        />
                    </div>

                    <p className='text-sm font-bold mt-5 mb-2 opacity-80'>COMPONENT</p>
                    <Select options={componentOptions} value={selectedComponent} onChange={setSelectedComponent} styles={selectStyles} placeholder="Choose a component..." />
                    
                    {selectedComponent && availableFrameworks.length > 0 && (
                        <div className="mt-3">
                            <p className='text-xs font-bold mb-2 opacity-60'>BUILT WITH</p>
                            <div className="flex flex-wrap gap-2">
                                {availableFrameworks.map(framework => (
                                    <span key={framework} className="px-3 py-1 text-xs font-semibold text-accent bg-accent/10 rounded-full">
                                        {framework}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    <p className='text-sm font-bold mt-5 mb-2 opacity-80'>FRAMEWORK</p>
                    <Select options={frameworkOptions} value={selectedFramework} onChange={setSelectedFramework} styles={selectStyles} />

                    <div className="flex items-center justify-end mt-4">
                        <button onClick={generateCode} className="flex items-center justify-center p-3 rounded-ui border-0 bg-accent px-5 gap-2 text-white font-semibold transition-all hover:opacity-90 active:scale-95">
                            <BsStars />
                            Get Code
                        </button>
                    </div>
                </div>

                <div className="relative mt-5 lg:mt-5 w-full h-[80vh] bg-[var(--secondary-bg)] rounded-ui overflow-hidden border border-[var(--border-color)]">
                    {!outputScreen ? (
                         <div className="w-full h-full flex flex-col items-center justify-center text-center p-4">
                            <div className="p-5 w-16 h-16 flex items-center justify-center text-3xl rounded-ui bg-accent text-white">
                                <HiOutlineCode />
                            </div>
                            <p className='text-[var(--text-color)] opacity-70 mt-4'>Your selected component will appear here.</p>
                        </div>
                    ) : (
                        <div className='flex flex-col h-full'>
                            <div className="flex-shrink-0 bg-[var(--tertiary-bg)] w-full h-12 flex items-center gap-2 p-2">
                                <button onClick={() => setTab(1)} className={`w-1/2 h-full rounded-ui text-sm font-medium transition-all ${tab === 1 ? "bg-accent text-white" : "bg-transparent text-[var(--text-color)] opacity-70 hover:opacity-100 hover:bg-[var(--primary-bg)]"}`}>Code</button>
                                <button onClick={() => setTab(2)} className={`w-1/2 h-full rounded-ui text-sm font-medium transition-all ${tab === 2 ? "bg-accent text-white" : "bg-transparent text-[var(--text-color)] opacity-70 hover:opacity-100 hover:bg-[var(--primary-bg)]"}`}>Preview</button>
                            </div>

                            <div className="flex-shrink-0 bg-[var(--tertiary-bg)] w-full h-12 flex items-center justify-between px-4 border-t border-b border-[var(--border-color)]">
                                <p className='font-semibold text-sm text-[var(--text-color)]'>{tab === 1 ? codeHeader : "Responsive Preview"}</p>
                                <div className="flex items-center gap-2 text-[var(--text-color)]">
                                    {tab === 1 ? (
                                        <>
                                            <button onClick={copyCode} title="Copy code" className="w-8 h-8 rounded-ui border border-[var(--icon-border-color)] flex items-center justify-center hover:bg-[var(--primary-bg)] transition-colors"><IoCopy /></button>
                                            <button onClick={downloadFile} title="Download file" className="w-8 h-8 rounded-ui border border-[var(--icon-border-color)] flex items-center justify-center hover:bg-[var(--primary-bg)] transition-colors"><PiExportBold /></button>
                                        </>
                                    ) : (
                                        <>
                                            <div className="flex items-center gap-1 p-1 rounded-ui border border-[var(--icon-border-color)]">
                                                <button onClick={() => setPreviewSize('100%')} title="Desktop" className={`w-8 h-6 rounded-ui flex items-center justify-center transition-colors ${previewSize === '100%' ? 'bg-accent text-white' : 'hover:bg-[var(--primary-bg)]'}`}><FaDesktop /></button>
                                                <button onClick={() => setPreviewSize('768px')} title="Tablet" className={`w-8 h-6 rounded-ui flex items-center justify-center transition-colors ${previewSize === '768px' ? 'bg-accent text-white' : 'hover:bg-[var(--primary-bg)]'}`}><FaTabletAlt /></button>
                                                <button onClick={() => setPreviewSize('375px')} title="Mobile" className={`w-8 h-6 rounded-ui flex items-center justify-center transition-colors ${previewSize === '375px' ? 'bg-accent text-white' : 'hover:bg-[var(--primary-bg)]'}`}><FaMobileAlt /></button>
                                            </div>
                                            <button onClick={() => setIsNewTabOpen(true)} title="Open in new tab" className="w-8 h-8 rounded-ui border border-[var(--icon-border-color)] flex items-center justify-center hover:bg-[var(--primary-bg)] transition-colors"><ImNewTab /></button>
                                            <button onClick={() => setRefreshKey(prev => prev + 1)} title="Refresh preview" className="w-8 h-8 rounded-ui border border-[var(--icon-border-color)] flex items-center justify-center hover:bg-[var(--primary-bg)] transition-colors"><FiRefreshCcw /></button>
                                        </>
                                    )}
                                </div>
                            </div>
                            
                            <div className="flex-grow h-full overflow-auto relative">
                                {tab === 1 ? (
                                    <Editor value={code} height="100%" theme={settings.theme === 'dark' ? 'vs-dark' : 'light'} language={editorLanguage} options={{ minimap: { enabled: false } }} />
                                ) : (
                                    <div className="p-4 w-full h-full flex justify-center items-center">
                                        <iframe key={refreshKey} srcDoc={code} style={{ width: previewSize, transition: 'width 0.3s ease-in-out' }} className="h-full bg-white shadow-lg rounded-ui border border-gray-300" title="Component Preview"></iframe>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </main>

            {/* --- Settings Panel and New Tab Preview Modals (unchanged) --- */}
            <div className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-300 ${isSettingsOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsSettingsOpen(false)}></div>
                <div className={`relative w-full max-w-xs m-4 transition-all duration-300 ${isSettingsOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
                    <UIEnginePanel />
                    <button onClick={() => setIsSettingsOpen(false)} className="absolute -top-2 -right-2 w-8 h-8 bg-[var(--secondary-bg)] rounded-full flex items-center justify-center border border-[var(--border-color)] text-[var(--text-color)] hover:bg-[var(--tertiary-bg)] transition-colors" title="Close settings">
                        <IoCloseSharp />
                    </button>
                </div>
            </div>

            {isNewTabOpen && (
                <div className="fixed inset-0 z-50 bg-white w-screen h-screen">
                    <div className="text-black w-full h-14 flex items-center justify-between px-5 bg-gray-100 border-b">
                        <p className='font-bold'>Full Screen Preview</p>
                        <button onClick={() => setIsNewTabOpen(false)} className="w-9 h-9 text-xl rounded-full border border-zinc-300 flex items-center justify-center hover:bg-gray-200 transition-colors"><IoCloseSharp /></button>
                    </div>
                    <iframe srcDoc={code} className="w-full h-[calc(100vh-56px)]" title="Fullscreen Component Preview"></iframe>
                </div>
            )}
        </>
    );
}

export default Home;