import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router';
import { blogService } from '../../Services/BlogService';
import { X, Menu } from 'lucide-react';
import toast from 'react-hot-toast';
// import CustomLoader from '../../Components/CustomLoader';
import {
    MessageSquare,
    Heart,
    Eye,
    BookOpen,
    User as UserIcon,
    PenTool,
    TrendingUp,
    Grid,
    List,
    Clock,
    ChevronRight,
    Search,
    TrendingUp as TrendingUpIcon,
    Clock as ClockIcon,
    Share2,
    Bookmark,
    BarChart3,
    Users,
    Award,
    Zap,
    Sparkles,
    ExternalLink,
    Bell,
    Settings,
    Home,
    FileText,
    Users as UsersIcon,
    Calendar,
    MoreHorizontal,
    Filter,
    CalendarDays,
    Mail,
    UserCircle,
    Feather,
    Edit3,
    TrendingUp as FireIcon,
    Compass,
    Hash
} from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../redux/store';
import { setAllBlogs, setCurrentUser } from '../../redux/features/blogSlice';

type ViewMode = 'grid' | 'list';

export default function HomePage() {
    const [isLoader, setIsLoader] = useState<boolean>(false);
    const [viewMode, setViewMode] = useState<ViewMode>('grid');
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [sortBy, setSortBy] = useState<'latest' | 'popular'>('latest');
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [activeNav, setActiveNav] = useState('home');

    const allBlogs = useSelector((state: RootState) => state.blog.allBlogs);
    const user = useSelector((state: RootState) => state.blog.user);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    // Filtered and sorted blogs
    const filteredBlogs = allBlogs.filter(blog => 
        blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const sortedBlogs = [...filteredBlogs].sort((a, b) => {
        if (sortBy === 'latest') {
            return new Date(b.create_at).getTime() - new Date(a.create_at).getTime();
        } else {
            return b.likes - a.likes;
        }
    });

    const navItems = [
        { id: 'home', label: 'Home', icon: <Home className="w-5 h-5" /> },
        { id: 'stories', label: 'My Stories', icon: <FileText className="w-5 h-5" /> },
        { id: 'explore', label: 'Explore', icon: <Compass className="w-5 h-5" /> },
        { id: 'trending', label: 'Trending', icon: <FireIcon className="w-5 h-5" /> },
        { id: 'community', label: 'Community', icon: <UsersIcon className="w-5 h-5" /> },
        { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-5 h-5" /> },
        { id: 'bookmarks', label: 'Bookmarks', icon: <Bookmark className="w-5 h-5" /> },
    ];
    useEffect(() => {
        getAllBlogs();
        getUserProfile();
    }, []);

    const getAllBlogs = async () => {
        try {
            if (allBlogs.length > 0) {
                return;
            }

            setIsLoader(true);
            const data = await blogService.fetchAllBlogs();
            if (!data.error) {
                dispatch(setAllBlogs(data.result));
                toast.success(data.message);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            console.log("Error HomePage : ", error);
            toast.error("Something went wrong !!");
        }
        setIsLoader(false);
    }

    const getUserProfile = async () => {
        try {
            if (user) {
                return;
            }
            const data = await blogService.fetchUserProfile();
            if (!data.error) {
                dispatch(setCurrentUser(data.result));
            }
        } catch (err) {
            console.error("Fetch User Profile : ", err);
        }
    }

    if (isLoader) {
        // return <CustomLoader />;
    }

    return (
        <div className="flex min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/20">
            {/* Mobile Sidebar Toggle */}
            <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="fixed left-4 top-4 z-50 rounded-lg bg-gradient-to-r from-gray-800 to-gray-900 p-2.5 text-white shadow-xl hover:shadow-2xl transition-all duration-300 lg:hidden"
            >
                {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            {/* Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-40 w-72 transform bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white shadow-2xl transition-transform duration-300 lg:static lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen lg:flex lg:flex-col ${
                sidebarOpen ? "translate-x-0" : "-translate-x-full"
            }`}>
                {/* Logo Section */}
                <div className="flex items-center gap-3 border-b border-gray-700/50 p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 shadow-lg">
                        <Feather className="h-6 w-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight">
                            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent font-black">
                                INK
                            </span>
                            <span className="text-white font-light">&</span>
                            <span className="bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent font-black">
                                INFLUENCE
                            </span>
                        </h1>
                        <p className="text-xs text-gray-400 mt-1">Where words create impact</p>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto p-4 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-900">
                    <div className="mb-4">
                        <ul className="space-y-2">
                            {navItems.map((item) => (
                                <li key={item.id}>
                                    <button
                                        onClick={() => {
                                            setActiveNav(item.id);
                                            setSidebarOpen(false);
                                        }}
                                        className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm transition-all duration-300 ${
                                            activeNav === item.id 
                                                ? 'bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 text-white shadow-lg' 
                                                : 'text-gray-300 hover:bg-gray-800/50 hover:text-white hover:shadow-md'
                                        }`}
                                    >
                                        <div className={`rounded-lg p-2 ${
                                            activeNav === item.id 
                                                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' 
                                                : 'bg-gray-800/50 text-gray-400'
                                        }`}>
                                            {item.icon}
                                        </div>
                                        {item.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick Stats */}
                    <div className="mt-8">
                        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                            Quick Stats
                        </h3>
                        <div className="space-y-3">
                            <div className="rounded-xl bg-gradient-to-r from-gray-800/50 to-gray-900/50 p-4 border border-gray-700/30 backdrop-blur-sm">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-300">Total Stories</span>
                                    <span className="text-sm font-semibold text-emerald-400">{allBlogs.length}</span>
                                </div>
                                <div className="mt-2 w-full bg-gray-700/50 rounded-full h-1.5">
                                    <div 
                                        className="bg-gradient-to-r from-emerald-500 to-emerald-400 h-1.5 rounded-full" 
                                        style={{ width: `${Math.min(allBlogs.length * 5, 100)}%` }}
                                    ></div>
                                </div>
                            </div>
                            <div className="rounded-xl bg-gradient-to-r from-gray-800/50 to-gray-900/50 p-4 border border-gray-700/30 backdrop-blur-sm">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-300">Total Likes</span>
                                    <span className="text-sm font-semibold text-blue-400">
                                        {allBlogs.reduce((sum, blog) => sum + blog.likes, 0)}
                                    </span>
                                </div>
                                <div className="mt-2 w-full bg-gray-700/50 rounded-full h-1.5">
                                    <div 
                                        className="bg-gradient-to-r from-blue-500 to-blue-400 h-1.5 rounded-full" 
                                        style={{ width: `${Math.min(allBlogs.reduce((sum, blog) => sum + blog.likes, 0) * 0.5, 100)}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Create Story Button */}
                <div className="p-4 border-t border-gray-700/50">
                    <button
                        onClick={() => navigate('/create')}
                        className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl flex items-center justify-center gap-2 hover:from-purple-700 hover:to-pink-700"
                    >
                        <PenTool className="h-5 w-5" />
                        Create Story
                    </button>
                </div>

                {/* User Profile */}
                <div className="border-t border-gray-700/50 bg-gradient-to-r from-gray-800 to-gray-900 p-4">
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            {user?.profile_image ? (
                                <img
                                    src={user.profile_image}
                                    alt={user.name}
                                    className="h-12 w-12 rounded-xl object-cover border-2 border-gray-700"
                                />
                            ) : (
                                <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center border-2 border-gray-700">
                                    <span className="text-white font-bold text-lg">{user?.name?.[0] || 'U'}</span>
                                </div>
                            )}
                            <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-gray-900 bg-gradient-to-r from-emerald-400 to-emerald-500"></div>
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate text-white">{user?.name || 'User'}</p>
                            <p className="text-xs text-gray-400 truncate">Writer • Lv. {Math.floor(allBlogs.length / 5) + 1}</p>
                        </div>
                        <button 
                            onClick={() => navigate('/profile')}
                            className="rounded-xl bg-gray-800/50 p-2 hover:bg-gray-700/50 transition-colors"
                            title="Profile Settings"
                        >
                            <Settings className="h-4 w-4 text-gray-300" />
                        </button>
                    </div>
                </div>
            </aside>

            {/* Overlay for mobile */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm lg:hidden transition-opacity duration-300"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                {/* Top Header */}
                <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/90 backdrop-blur-xl">
                    <div className="flex items-center justify-between p-4 lg:p-6">
                        <div className="lg:hidden">
                            <h2 className="text-xl font-bold text-gray-900">INK & INFLUENCE</h2>
                            <p className="text-sm text-gray-600">Your writing journey starts here</p>
                        </div>
                        <div className="hidden lg:block">
                            <h2 className="text-2xl font-bold text-gray-900">Welcome back, {user?.name?.split(' ')[0] || 'Writer'}! ✨</h2>
                            <p className="text-sm text-gray-600">Craft stories that inspire and influence</p>
                        </div>

                        <div className="flex items-center gap-4">
                            {/* Search */}
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                                <input
                                    type="search"
                                    placeholder="Search stories, topics, authors..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-72 rounded-xl border border-gray-300 bg-gray-50 py-3 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-500 focus:border-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-800/20 transition-colors"
                                />
                            </div>

                            {/* Notification & Profile */}
                            <div className="flex items-center gap-3">
                                <button className="relative rounded-xl bg-gray-100 p-2.5 hover:bg-gray-200 transition-colors group">
                                    <Bell className="h-5 w-5 text-gray-700" />
                                    <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-gradient-to-r from-red-500 to-pink-500 ring-2 ring-white"></span>
                                </button>
                                <div className="hidden lg:flex items-center gap-3 rounded-xl bg-gray-50 px-3 py-2">
                                    <div className="h-8 w-8 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                                        <span className="text-white font-bold text-sm">{user?.name?.[0] || 'U'}</span>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">{user?.name?.split(' ')[0] || 'User'}</p>
                                        <p className="text-xs text-gray-500">Writer</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Main Content Area */}
                <div className="p-4 lg:p-6">
                    {/* Hero Section */}
                    <div className="mb-8 rounded-2xl bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 p-8 text-white shadow-2xl">
                        <div className="flex flex-col justify-between lg:flex-row lg:items-center">
                            <div className="mb-6 lg:mb-0">
                                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 backdrop-blur-sm">
                                    <Zap className="h-3 w-3" />
                                    <span className="text-sm font-medium">INK & INFLUENCE Platform</span>
                                </div>
                                <h1 className="mb-4 text-3xl font-bold lg:text-4xl">
                                    Welcome to{' '}
                                    <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                                        INK & INFLUENCE
                                    </span>
                                </h1>
                                <p className="max-w-2xl text-gray-300/90">
                                    Discover, read, and share amazing stories from our vibrant community of writers
                                </p>
                            </div>
                            <div className="flex flex-col gap-3 sm:flex-row">
                                <button
                                    onClick={() => navigate('/create')}
                                    className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-white to-gray-100 px-6 py-3.5 text-sm font-semibold text-gray-900 shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl"
                                >
                                    <PenTool className="h-4 w-4" />
                                    Start Writing
                                </button>
                                <button 
                                    onClick={() => navigate('/explore')}
                                    className="flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white/60 hover:bg-white/10"
                                >
                                    <Compass className="h-4 w-4" />
                                    Explore Stories
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* User Profile Card (Mobile) */}
                    {user && (
                        <div className="mb-8 lg:hidden">
                            <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-xl border border-gray-100 p-6">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="relative w-16 h-16">
                                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-0.5">
                                            <div className="w-full h-full bg-white rounded-full p-0.5">
                                                {user.profile_image ? (
                                                    <img
                                                        src={user.profile_image}
                                                        alt={user.name}
                                                        className="w-full h-full rounded-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center">
                                                        <UserCircle className="w-8 h-8 text-gray-400" />
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-bold text-gray-900">{user.name}</h2>
                                        <div className="inline-flex items-center px-2 py-0.5 rounded-full bg-purple-50 text-purple-600 text-xs font-medium">
                                            <TrendingUp className="w-3 h-3 mr-1" />
                                            Level {Math.floor(allBlogs.length / 5) + 1}
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => navigate('/profile')}
                                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium py-2.5 px-4 rounded-xl hover:shadow-lg transition-all duration-300"
                                >
                                    View Full Profile
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Stats Grid */}
                    {/* <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {stats.map((stat, index) => (
                            <div
                                key={index}
                                className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-lg transition-all hover:-translate-y-1 hover:border-gray-300 hover:shadow-xl"
                            >
                                <div className="mb-4 flex items-center justify-between">
                                    <div className={`rounded-xl bg-gradient-to-r ${stat.color} p-3 text-white`}>
                                        {stat.icon}
                                    </div>
                                    <span className="text-xs font-semibold text-emerald-600 bg-emerald-100 px-2 py-1 rounded-full">
                                        +12%
                                    </span>
                                </div>
                                <h3 className="mb-1 text-3xl font-bold text-gray-900">{stat.value}</h3>
                                <p className="text-sm text-gray-600">{stat.label}</p>
                            </div>
                        ))}
                    </div> */}

                    {/* Controls Bar */}
                    <div className="mb-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">
                                    Featured Stories <span className="text-gray-400">({sortedBlogs.length})</span>
                                </h2>
                                <p className="text-sm text-gray-600">Discover amazing content from our community</p>
                            </div>

                            <div className="flex items-center gap-4">
                                {/* Sort Dropdown */}
                                <div className="relative">
                                    <select
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value as 'latest' | 'popular')}
                                        className="rounded-xl border border-gray-300 bg-gray-50 py-2.5 pl-4 pr-10 text-sm text-gray-900 focus:border-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-800/20 appearance-none"
                                    >
                                        <option value="latest">Latest First</option>
                                        <option value="popular">Most Popular</option>
                                    </select>
                                    <Filter className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 pointer-events-none" />
                                </div>

                                {/* View Toggle */}
                                <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-xl">
                                    <button
                                        onClick={() => setViewMode('grid')}
                                        className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                                    >
                                        <Grid className="w-5 h-5" />
                                    </button>
                                    <button
                                        onClick={() => setViewMode('list')}
                                        className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                                    >
                                        <List className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Empty State */}
                    {sortedBlogs.length === 0 && !isLoader && (
                        <div className="text-center py-16">
                            <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center">
                                <Feather className="w-16 h-16 text-gray-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">
                                {searchQuery ? 'No results found' : 'No stories yet'}
                            </h3>
                            <p className="text-gray-600 max-w-md mx-auto mb-6">
                                {searchQuery
                                    ? `No stories found for "${searchQuery}". Try a different search.`
                                    : 'Be the first to share your amazing story with our community!'
                                }
                            </p>
                            {!searchQuery && (
                                <button
                                    onClick={() => navigate('/create')}
                                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium rounded-xl hover:shadow-lg transition-all duration-300"
                                >
                                    <PenTool className="w-5 h-5 mr-2" />
                                    Create Your First Story
                                </button>
                            )}
                        </div>
                    )}

                    {/* Grid View */}
                    {viewMode === 'grid' && sortedBlogs.length > 0 && (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {sortedBlogs.slice(1).map((blog) => (
                                    <div
                                        key={blog._id}
                                        className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl cursor-pointer"
                                        onClick={() => navigate(`/blog/${blog._id}`)}
                                    >
                                        {/* Thumbnail */}
                                        <div className="relative h-48 overflow-hidden">
                                            <img
                                                src={blog.thumbnail}
                                                alt={blog.title}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                            <div className="absolute top-3 right-3">
                                                <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-semibold rounded-full">
                                                    {blog.category}
                                                </span>
                                            </div>
                                            <div className="absolute bottom-3 left-3">
                                                <span className="px-2 py-1 bg-black/60 backdrop-blur-sm text-white text-xs font-medium rounded-full flex items-center gap-1">
                                                    <Clock className="w-3 h-3" />
                                                    {blog.create_at}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="p-5">
                                            <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-purple-600 transition-colors">
                                                {blog.title}
                                            </h3>
                                            <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                                                {blog.subtitle}
                                            </p>

                                            {/* Stats */}
                                            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                                <div className="flex items-center gap-4">
                                                    <div className="flex items-center gap-1 text-gray-500">
                                                        <Heart className="w-4 h-4 text-red-500" />
                                                        <span className="text-sm font-medium">{blog.likes}</span>
                                                    </div>
                                                    <div className="flex items-center gap-1 text-gray-500">
                                                        <MessageSquare className="w-4 h-4 text-blue-500" />
                                                        <span className="text-sm font-medium">{blog.comment.length}</span>
                                                    </div>
                                                </div>
                                                <button className="text-purple-600 hover:text-purple-700 text-sm font-medium flex items-center gap-1">
                                                    Read
                                                    <ExternalLink className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Featured Blog Card (First blog) */}
                            {sortedBlogs.length > 0 && (
                                <div className="mt-8">
                                    <div className="bg-gradient-to-r from-purple-900 to-pink-800 rounded-2xl overflow-hidden shadow-2xl">
                                        <div className="md:flex">
                                            <div className="md:w-2/5 relative">
                                                <img
                                                    src={sortedBlogs[0].thumbnail}
                                                    alt={sortedBlogs[0].title}
                                                    className="w-full h-64 md:h-full object-cover"
                                                />
                                                <div className="absolute top-4 left-4">
                                                    <span className="px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-semibold rounded-full flex items-center gap-1">
                                                        <TrendingUpIcon className="w-3 h-3" />
                                                        Featured
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="md:w-3/5 p-8">
                                                <span className="inline-block px-3 py-1 bg-white/10 text-white text-sm rounded-full mb-4">
                                                    {sortedBlogs[0].category}
                                                </span>
                                                <h3 className="text-2xl font-bold text-white mb-3">
                                                    {sortedBlogs[0].title}
                                                </h3>
                                                <p className="text-gray-300 mb-4 line-clamp-2">
                                                    {sortedBlogs[0].subtitle}
                                                </p>
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center text-gray-300 text-sm">
                                                        <CalendarDays className="w-4 h-4 mr-1" />
                                                        {sortedBlogs[0].create_at}
                                                    </div>
                                                    <button
                                                        onClick={() => navigate(`/blog/${sortedBlogs[0]._id}`)}
                                                        className="inline-flex items-center px-4 py-2 bg-white text-gray-900 font-medium rounded-lg hover:bg-gray-100 transition-colors"
                                                    >
                                                        Read Full Story
                                                        <Eye className="w-4 h-4 ml-2" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </>
                    )}

                    {/* List View */}
                    {viewMode === 'list' && sortedBlogs.length > 0 && (
                        <div className="space-y-4">
                            {sortedBlogs.map((blog) => (
                                <div
                                    key={blog._id}
                                    className="group flex flex-col sm:flex-row gap-4 p-5 rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-lg transition-all hover:-translate-y-0.5 cursor-pointer"
                                    onClick={() => navigate(`/blog/${blog._id}`)}
                                >
                                    {/* Thumbnail */}
                                    <div className="sm:w-1/3 relative overflow-hidden rounded-xl">
                                        <img
                                            src={blog.thumbnail}
                                            alt={blog.title}
                                            className="w-full h-48 sm:h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                        <div className="absolute top-2 left-2">
                                            <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-semibold rounded">
                                                {blog.category}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="sm:w-2/3 flex flex-col justify-between py-1">
                                        <div>
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className="inline-flex items-center px-3 py-1 bg-purple-50 text-purple-600 text-xs font-medium rounded-full">
                                                    {blog.category}
                                                </span>
                                                <span className="text-gray-400 text-sm flex items-center gap-1">
                                                    <ClockIcon className="w-3 h-3" />
                                                    {blog.create_at}
                                                </span>
                                            </div>
                                            <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                                                {blog.title}
                                            </h3>
                                            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                                                {blog.subtitle}
                                            </p>
                                        </div>

                                        {/* Stats and Actions */}
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-4 text-gray-500">
                                                <div className="flex items-center gap-1">
                                                    <Heart className="w-4 h-4 text-red-500" />
                                                    <span className="text-sm">{blog.likes}</span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <MessageSquare className="w-4 h-4 text-blue-500" />
                                                    <span className="text-sm">{blog.comment.length}</span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <Eye className="w-4 h-4 text-gray-500" />
                                                    <span className="text-sm">0</span>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <button className="p-2 rounded-lg hover:bg-gray-100">
                                                    <Bookmark className="w-4 h-4 text-gray-400" />
                                                </button>
                                                <button className="p-2 rounded-lg hover:bg-gray-100">
                                                    <Share2 className="w-4 h-4 text-gray-400" />
                                                </button>
                                                <button className="text-purple-600 hover:text-purple-700 text-sm font-medium flex items-center gap-1">
                                                    Read
                                                    <ChevronRight className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <footer className="mt-12 pt-8 pb-6 border-t border-gray-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col md:flex-row justify-between items-center">
                            <div className="flex items-center gap-3 mb-4 md:mb-0">
                                <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center">
                                    <Feather className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                    <p className="text-gray-500 text-sm">
                                        © {new Date().getFullYear()} INK & INFLUENCE. All rights reserved.
                                    </p>
                                    <p className="text-xs text-gray-400">Where words create impact</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6 text-sm text-gray-500">
                                <span className="hover:text-purple-600 cursor-pointer transition-colors">Privacy Policy</span>
                                <span className="hover:text-purple-600 cursor-pointer transition-colors">Terms</span>
                                <span className="hover:text-purple-600 cursor-pointer transition-colors">Contact</span>
                                <span className="hover:text-purple-600 cursor-pointer transition-colors">About</span>
                            </div>
                        </div>
                    </div>
                </footer>
            </main>
        </div>
    );
}