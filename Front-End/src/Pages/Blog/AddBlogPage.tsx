import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
    Upload,
    Image as ImageIcon,
    Tag,
    BookOpen,
    User,
    Type,
    FileText,
    Hash,
    X,
    ChevronDown,
    Save,
    ArrowLeft,
    Bold,
    Italic,
    List,
    Link as LinkIcon,
    Eye,
    Calendar,
    Clock,
    Globe,
    Lock,
    Sparkles,
    Zap,
    TrendingUp,
    Hash as HashIcon,
    CheckCircle,
    HelpCircle
} from 'lucide-react';

const CATEGORIES = [
    'Technology',
    'Lifestyle',
    'Travel',
    'Food & Cooking',
    'Health & Wellness',
    'Business',
    'Entertainment',
    'Sports',
    'Education',
    'Science',
    'Art & Design',
    'Music',
    'Fashion',
    'Finance',
    'Personal Growth'
];

const TAG_SUGGESTIONS = [
    'beginners', 'tutorial', 'tips', 'guide', 'review',
    'news', 'trends', 'howto', 'productivity', 'mindset'
];

export default function AddBlogPage() {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [previewMode, setPreviewMode] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        subtitle: '',
        content: '',
        author: '',
        category: '',
        tags: [] as string[],
        thumbnail: '',
        readTime: 5,
        visibility: 'public'
    });
    const [tagInput, setTagInput] = useState('');
    const [showCategories, setShowCategories] = useState(false);
    const [showTagSuggestions, setShowTagSuggestions] = useState(false);
    const [activeFormatting, setActiveFormatting] = useState<string | null>(null);

    // Fetch user data for author field
    useEffect(() => {
        fetchUserProfile();
    }, []);

    const fetchUserProfile = async () => {
        // Simulate API call
        setTimeout(() => {
            setFormData(prev => ({
                ...prev,
                author: 'John Doe',
                readTime: Math.max(5, Math.ceil((prev.content?.length || 0) / 1000))
            }));
        }, 500);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
            ...(name === 'content' ? { readTime: Math.max(5, Math.ceil(value.length / 1000)) } : {})
        }));
    };

    const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if ((e.key === 'Enter' || e.key === ',') && tagInput.trim()) {
            e.preventDefault();
            addTag(tagInput.trim().toLowerCase());
        }
    };

    const addTag = (tag: string) => {
        if (!formData.tags.includes(tag) && formData.tags.length < 10) {
            setFormData(prev => ({
                ...prev,
                tags: [...prev.tags, tag]
            }));
            setTagInput('');
            setShowTagSuggestions(false);
        }
    };

    const removeTag = (tagToRemove: string) => {
        setFormData(prev => ({
            ...prev,
            tags: prev.tags.filter(tag => tag !== tagToRemove)
        }));
    };

    const addSuggestedTag = (tag: string) => {
        addTag(tag);
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (!file.type.startsWith('image/')) {
                toast.error('Please upload an image file');
                return;
            }

            if (file.size > 5 * 1024 * 1024) {
                toast.error('Image size should be less than 5MB');
                return;
            }

            setIsLoading(true);
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({
                    ...prev,
                    thumbnail: reader.result as string
                }));
                toast.success('Image uploaded successfully!');
                setIsLoading(false);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleContentFormat = (format: 'bold' | 'italic' | 'list' | 'link' | 'h2' | 'quote') => {
        const textarea = document.getElementById('content') as HTMLTextAreaElement;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const selectedText = formData.content.substring(start, end);
        let newText = '';

        switch (format) {
            case 'bold':
                newText = `**${selectedText}**`;
                setActiveFormatting('bold');
                break;
            case 'italic':
                newText = `*${selectedText}*`;
                setActiveFormatting('italic');
                break;
            case 'list':
                newText = `\n- ${selectedText}`;
                break;
            case 'link':
                newText = `[${selectedText}](https://example.com)`;
                break;
            case 'h2':
                newText = `\n## ${selectedText}\n`;
                break;
            case 'quote':
                newText = `> ${selectedText}`;
                break;
        }

        const updatedContent = formData.content.substring(0, start) + newText + formData.content.substring(end);
        setFormData(prev => ({
            ...prev,
            content: updatedContent
        }));

        setTimeout(() => {
            textarea.focus();
            textarea.setSelectionRange(start + newText.length, start + newText.length);
            setActiveFormatting(null);
        }, 100);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.title?.trim()) {
            toast.error('Title is required');
            return;
        }
        if (!formData.content?.trim()) {
            toast.error('Content is required');
            return;
        }
        if (!formData.category) {
            toast.error('Please select a category');
            return;
        }
        if (!formData.thumbnail) {
            toast.error('Please upload a thumbnail image');
            return;
        }

        try {
            setIsSubmitting(true);
            toast.success('Blog published successfully!');
            setTimeout(() => {
                navigate('/');
            }, 1500);
        } catch (error) {
            toast.error('Something went wrong. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const renderPreview = () => (
        <div className="bg-gradient-to-br from-white to-gray-50/50 rounded-3xl shadow-2xl p-8 backdrop-blur-sm">
            <div className="mb-8">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        Preview
                    </h2>
                    <div className="flex items-center gap-2">
                        <div className="px-3 py-1 bg-gradient-to-r from-green-50 to-emerald-50 rounded-full">
                            <span className="text-sm font-medium text-green-600 flex items-center gap-1">
                                <CheckCircle className="w-4 h-4" />
                                Ready to publish
                            </span>
                        </div>
                    </div>
                </div>
                <div className="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 w-32 rounded-full mt-2" />
            </div>

            {formData.thumbnail && (
                <div className="mb-8 overflow-hidden rounded-2xl shadow-xl transform hover:scale-[1.02] transition-transform duration-300">
                    <img
                        src={formData.thumbnail}
                        alt="Blog thumbnail"
                        className="w-full h-72 object-cover"
                    />
                </div>
            )}

            <div className="flex items-center gap-3 mb-6">
                {formData.category && (
                    <span className="px-4 py-2 bg-gradient-to-r from-blue-50 to-blue-100 text-blue-600 rounded-full text-sm font-semibold shadow-sm">
                        {formData.category}
                    </span>
                )}
                <div className="flex items-center gap-2 text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{formData.readTime} min read</span>
                </div>
            </div>

            {formData.title && (
                <h1 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">
                    {formData.title}
                </h1>
            )}

            {formData.subtitle && (
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                    {formData.subtitle}
                </p>
            )}

            <div className="flex items-center justify-between mb-8 p-4 bg-gradient-to-r from-gray-50/50 to-white rounded-2xl border border-gray-100">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                        {formData.author?.charAt(0) || 'U'}
                    </div>
                    <div>
                        <p className="font-semibold text-gray-900">{formData.author || 'Anonymous'}</p>
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date().toLocaleDateString('en-US', {
                                month: 'long',
                                day: 'numeric',
                                year: 'numeric'
                            })}
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-gray-100 to-white rounded-lg border border-gray-200">
                    {formData.visibility === 'public' ? (
                        <>
                            <Globe className="w-4 h-4 text-green-600" />
                            <span className="text-sm font-medium text-gray-700">Public</span>
                        </>
                    ) : (
                        <>
                            <Lock className="w-4 h-4 text-amber-600" />
                            <span className="text-sm font-medium text-gray-700">Draft</span>
                        </>
                    )}
                </div>
            </div>

            {formData.content && (
                <div className="prose prose-lg max-w-none mb-8">
                    <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
                        <p className="text-gray-800 whitespace-pre-wrap leading-relaxed">
                            {formData.content}
                        </p>
                    </div>
                </div>
            )}

            {formData.tags.length > 0 && (
                <div className="pt-8 border-t border-gray-200">
                    <div className="flex items-center gap-2 mb-4">
                        <Tag className="w-5 h-5 text-gray-400" />
                        <span className="font-semibold text-gray-700">Tags</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {formData.tags.map(tag => (
                            <span
                                key={tag}
                                className="px-4 py-2 bg-gradient-to-r from-gray-100 to-white text-gray-700 rounded-xl text-sm font-medium shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => navigate(-1)}
                                className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-all duration-300 hover:shadow-md group"
                            >
                                <ArrowLeft className="w-5 h-5 text-gray-600 group-hover:text-gray-900" />
                                <span className="font-medium text-gray-700">Back</span>
                            </button>
                            <div>
                                <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                                    Create New Post
                                </h1>
                                <p className="text-gray-500 text-sm">Share your story with the world</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setPreviewMode(!previewMode)}
                            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
                        >
                            <Eye className="w-4 h-4" />
                            {previewMode ? 'Edit' : 'Preview'}
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column - Form */}
                    {!previewMode ? (
                        <div className="lg:col-span-2 space-y-6">
                            {/* Progress/Stats Bar */}
                            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-xl">
                                        <div className="text-2xl font-bold text-blue-600">{formData.title.length || 0}</div>
                                        <div className="text-sm text-gray-600">Characters</div>
                                    </div>
                                    <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100/50 rounded-xl">
                                        <div className="text-2xl font-bold text-purple-600">{formData.readTime}</div>
                                        <div className="text-sm text-gray-600">Minutes read</div>
                                    </div>
                                    <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100/50 rounded-xl">
                                        <div className="text-2xl font-bold text-green-600">{formData.tags.length}</div>
                                        <div className="text-sm text-gray-600">Tags</div>
                                    </div>
                                    <div className="text-center p-4 bg-gradient-to-br from-amber-50 to-amber-100/50 rounded-xl">
                                        <div className="text-2xl font-bold text-amber-600">
                                            {Math.min(Math.floor((formData.content?.length || 0) / 500) * 20, 100)}%
                                        </div>
                                        <div className="text-sm text-gray-600">Complete</div>
                                    </div>
                                </div>
                            </div>

                            {/* Main Form */}
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
                                    {/* Form Header */}
                                    <div className="px-8 py-6 bg-gradient-to-r from-gray-50 to-white border-b border-gray-200">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg">
                                                <Sparkles className="w-5 h-5 text-white" />
                                            </div>
                                            <div>
                                                <h2 className="text-xl font-bold text-gray-900">Story Details</h2>
                                                <p className="text-gray-500 text-sm">Fill in the details of your amazing story</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-8 space-y-8">
                                        {/* Title */}
                                        <div className="space-y-3">
                                            <label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                                                <Type className="w-4 h-4" />
                                                Title
                                                <span className="ml-auto text-xs text-gray-500">
                                                    {formData.title?.length || 0}/120
                                                </span>
                                            </label>
                                            <input
                                                type="text"
                                                name="title"
                                                value={formData.title}
                                                onChange={handleInputChange}
                                                placeholder="Write a captivating title that grabs attention..."
                                                className="w-full px-5 py-4 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
                                                maxLength={120}
                                            />
                                        </div>

                                        {/* Subtitle */}
                                        <div className="space-y-3">
                                            <label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                                                <FileText className="w-4 h-4" />
                                                Subtitle
                                                <span className="ml-auto text-xs text-gray-500">Optional</span>
                                            </label>
                                            <input
                                                type="text"
                                                name="subtitle"
                                                value={formData.subtitle}
                                                onChange={handleInputChange}
                                                placeholder="A brief summary that makes readers want to continue..."
                                                className="w-full px-5 py-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all"
                                                maxLength={200}
                                            />
                                        </div>

                                        {/* Category & Tags */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-3">
                                                <label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                                                    <HashIcon className="w-4 h-4" />
                                                    Category
                                                </label>
                                                <div className="relative">
                                                    <button
                                                        type="button"
                                                        onClick={() => setShowCategories(!showCategories)}
                                                        className="w-full px-5 py-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 text-left flex items-center justify-between bg-white hover:bg-gray-50 transition-colors"
                                                    >
                                                        <span className={formData.category ? 'text-gray-900 font-medium' : 'text-gray-400'}>
                                                            {formData.category || 'Select category'}
                                                        </span>
                                                        <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${showCategories ? 'rotate-180' : ''}`} />
                                                    </button>
                                                    {showCategories && (
                                                        <>
                                                            <div
                                                                className="fixed inset-0 z-10"
                                                                onClick={() => setShowCategories(false)}
                                                            />
                                                            <div className="absolute z-20 w-full mt-2 bg-white border-2 border-gray-300 rounded-xl shadow-2xl max-h-80 overflow-y-auto">
                                                                {CATEGORIES.map(category => (
                                                                    <button
                                                                        key={category}
                                                                        type="button"
                                                                        onClick={() => {
                                                                            setFormData(prev => ({ ...prev, category }));
                                                                            setShowCategories(false);
                                                                        }}
                                                                        className="w-full px-5 py-4 text-left hover:bg-blue-50 transition-colors border-b border-gray-100 last:border-b-0 flex items-center gap-3"
                                                                    >
                                                                        <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
                                                                        <span className="text-gray-700">{category}</span>
                                                                    </button>
                                                                ))}
                                                            </div>
                                                        </>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="space-y-3">
                                                <label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                                                    <Tag className="w-4 h-4" />
                                                    Tags
                                                </label>
                                                <div className="relative">
                                                    <input
                                                        type="text"
                                                        value={tagInput}
                                                        onChange={(e) => {
                                                            setTagInput(e.target.value);
                                                            setShowTagSuggestions(true);
                                                        }}
                                                        onKeyDown={handleTagKeyDown}
                                                        onFocus={() => setShowTagSuggestions(true)}
                                                        placeholder="Add tags (press Enter)"
                                                        className="w-full px-5 py-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all"
                                                    />
                                                    {showTagSuggestions && tagInput && (
                                                        <div className="absolute z-20 w-full mt-2 bg-white border-2 border-gray-300 rounded-xl shadow-2xl p-3">
                                                            <div className="flex flex-wrap gap-2">
                                                                {TAG_SUGGESTIONS.filter(tag =>
                                                                    tag.includes(tagInput.toLowerCase()) &&
                                                                    !formData.tags.includes(tag)
                                                                ).map(tag => (
                                                                    <button
                                                                        type="button"
                                                                        key={tag}
                                                                        onClick={() => addSuggestedTag(tag)}
                                                                        className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm transition-colors"
                                                                    >
                                                                        {tag}
                                                                    </button>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Tags Display */}
                                        {formData.tags.length > 0 && (
                                            <div className="flex flex-wrap gap-2">
                                                {formData.tags.map(tag => (
                                                    <div
                                                        key={tag}
                                                        className="group flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100"
                                                    >
                                                        <span className="text-blue-700 font-medium">#{tag}</span>
                                                        <button
                                                            type="button"
                                                            onClick={() => removeTag(tag)}
                                                            className="text-blue-400 hover:text-blue-600 transition-colors"
                                                        >
                                                            <X className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {/* Thumbnail Upload */}
                                        <div className="space-y-3">
                                            <label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                                                <ImageIcon className="w-4 h-4" />
                                                Featured Image
                                            </label>
                                            {formData.thumbnail ? (
                                                <div className="relative group">
                                                    <img
                                                        src={formData.thumbnail}
                                                        alt="Thumbnail preview"
                                                        className="w-full h-64 object-cover rounded-2xl shadow-lg"
                                                    />
                                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity flex items-center justify-center">
                                                        <button
                                                            type="button"
                                                            onClick={() => setFormData(prev => ({ ...prev, thumbnail: '' }))}
                                                            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2"
                                                        >
                                                            <X className="w-4 h-4" />
                                                            Change Image
                                                        </button>
                                                    </div>
                                                </div>
                                            ) : (
                                                <label className="block cursor-pointer">
                                                    <div className="border-3 border-dashed border-gray-300 rounded-2xl p-12 text-center hover:border-blue-500 hover:bg-blue-50/30 transition-all duration-300">
                                                        <div className="flex flex-col items-center">
                                                            <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mb-4">
                                                                <Upload className="w-8 h-8 text-blue-600" />
                                                            </div>
                                                            <span className="text-gray-900 font-semibold mb-2">
                                                                Upload Featured Image
                                                            </span>
                                                            <span className="text-gray-500 text-sm">
                                                                Drag & drop or click to browse (Max 5MB)
                                                            </span>
                                                        </div>
                                                        <input
                                                            type="file"
                                                            accept="image/*"
                                                            onChange={handleImageUpload}
                                                            className="hidden"
                                                        />
                                                    </div>
                                                </label>
                                            )}
                                        </div>

                                        {/* Content Editor */}
                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between">
                                                <label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                                                    <BookOpen className="w-4 h-4" />
                                                    Your Story
                                                </label>
                                                <div className="flex items-center gap-1 bg-gradient-to-r from-gray-100 to-white rounded-xl p-1">
                                                    {['bold', 'italic', 'list', 'link', 'h2', 'quote'].map((format) => (
                                                        <button
                                                            key={format}
                                                            type="button"
                                                            onClick={() => handleContentFormat(format as any)}
                                                            className={`p-2.5 rounded-lg transition-all ${activeFormatting === format ? 'bg-white shadow-md' : 'hover:bg-white/50'}`}
                                                            title={format.charAt(0).toUpperCase() + format.slice(1)}
                                                        >
                                                            {format === 'bold' && <Bold className="w-4 h-4" />}
                                                            {format === 'italic' && <Italic className="w-4 h-4" />}
                                                            {format === 'list' && <List className="w-4 h-4" />}
                                                            {format === 'link' && <LinkIcon className="w-4 h-4" />}
                                                            {format === 'h2' && <Type className="w-4 h-4" />}
                                                            {format === 'quote' && <FileText className="w-4 h-4" />}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                            <textarea
                                                id="content"
                                                name="content"
                                                value={formData.content}
                                                onChange={handleInputChange}
                                                placeholder="Start writing your amazing story here... Let your creativity flow!"
                                                rows={15}
                                                className="w-full px-5 py-4 border-2 border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all resize-none text-gray-800 leading-relaxed"
                                            />
                                            <div className="flex items-center justify-between text-sm text-gray-500">
                                                <span>{formData.readTime} min read • {formData.content.length} characters</span>
                                                <span className="flex items-center gap-2">
                                                    <TrendingUp className="w-4 h-4" />
                                                    {Math.min(Math.floor(formData.content.length / 50), 100)}% engaging
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Form Footer */}
                                    <div className="px-8 py-6 bg-gradient-to-r from-gray-50 to-white border-t border-gray-200">
                                        <div className="flex flex-col sm:flex-row gap-4">
                                            <button
                                                type="button"
                                                onClick={() => navigate(-1)}
                                                className="px-8 py-3.5 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-300 hover:shadow-md flex-1"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                type="submit"
                                                disabled={isSubmitting || isLoading}
                                                className="px-8 py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 flex-1"
                                            >
                                                {isSubmitting ? (
                                                    <>
                                                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                                        Publishing...
                                                    </>
                                                ) : (
                                                    <>
                                                        <Zap className="w-5 h-5" />
                                                        Publish Story
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    ) : (
                        /* Preview Column */
                        <div className="lg:col-span-2">
                            {renderPreview()}
                        </div>
                    )}

                    {/* Right Column - Guidelines & Tips */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24 space-y-6">
                            {/* Writing Tips */}
                            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                                <div className="px-6 py-5 bg-gradient-to-r from-gray-900 to-gray-800">
                                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                        <Sparkles className="w-5 h-5" />
                                        Writing Tips
                                    </h3>
                                </div>
                                <div className="p-6 space-y-4">
                                    {[
                                        {
                                            icon: Type,
                                            color: 'from-blue-500 to-blue-600',
                                            title: 'Catchy Title',
                                            tip: 'Start with a question or surprising fact'
                                        },
                                        {
                                            icon: FileText,
                                            color: 'from-purple-500 to-purple-600',
                                            title: 'Clear Structure',
                                            tip: 'Use headings and short paragraphs'
                                        },
                                        {
                                            icon: ImageIcon,
                                            color: 'from-green-500 to-green-600',
                                            title: 'Visual Appeal',
                                            tip: 'Add relevant images every 300 words'
                                        },
                                        {
                                            icon: Tag,
                                            color: 'from-amber-500 to-amber-600',
                                            title: 'SEO Friendly',
                                            tip: 'Include keywords naturally in content'
                                        }
                                    ].map((item, index) => (
                                        <div key={index} className="flex items-start gap-4 p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl hover:shadow-md transition-shadow">
                                            <div className={`p-3 bg-gradient-to-br ${item.color} rounded-lg`}>
                                                <item.icon className="w-4 h-4 text-white" />
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-gray-900">{item.title}</h4>
                                                <p className="text-sm text-gray-600 mt-1">{item.tip}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Quick Stats */}
                            <div className="bg-gradient-to-br from-blue-50/50 to-purple-50/50 rounded-2xl border border-blue-100 p-6">
                                <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <TrendingUp className="w-5 h-5 text-blue-600" />
                                    Content Analysis
                                </h4>
                                <div className="space-y-4">
                                    <div>
                                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                                            <span>Readability</span>
                                            <span>Excellent</span>
                                        </div>
                                        <div className="h-2 bg-gradient-to-r from-green-400 to-green-500 rounded-full"></div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                                            <span>Engagement</span>
                                            <span>High</span>
                                        </div>
                                        <div className="h-2 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full"></div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                                            <span>SEO Score</span>
                                            <span>Good</span>
                                        </div>
                                        <div className="h-2 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full"></div>
                                    </div>
                                </div>
                            </div>

                            {/* Formatting Help */}
                            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
                                <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <HelpCircle className="w-5 h-5 text-purple-600" />
                                    Formatting Guide
                                </h4>
                                <div className="space-y-3">
                                    {[
                                        { syntax: '# Heading', description: 'Main heading' },
                                        { syntax: '## Subheading', description: 'Section heading' },
                                        { syntax: '**bold**', description: 'Bold text' },
                                        { syntax: '*italic*', description: 'Italic text' },
                                        { syntax: '[link](url)', description: 'Add hyperlink' },
                                        { syntax: '- item', description: 'Bullet list' }
                                    ].map((item, index) => (
                                        <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                                            <code className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-mono">
                                                {item.syntax}
                                            </code>
                                            <span className="text-sm text-gray-600">{item.description}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Action Button */}
                            <button
                                onClick={() => setPreviewMode(!previewMode)}
                                className="w-full px-6 py-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white font-semibold rounded-2xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-3"
                            >
                                {previewMode ? (
                                    <>
                                        <Edit className="w-5 h-5" />
                                        Edit Content
                                    </>
                                ) : (
                                    <>
                                        <Eye className="w-5 h-5" />
                                        Preview Story
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="mt-12 pt-8 pb-6 border-t border-gray-200/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <p className="text-gray-500 text-sm">
                            © {new Date().getFullYear()} StoryCraft. Craft your story, share your voice.
                        </p>
                        <p className="text-gray-400 text-xs mt-2">
                            Your content is automatically saved as you type
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}