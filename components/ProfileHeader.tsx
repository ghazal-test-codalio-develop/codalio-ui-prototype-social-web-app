import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Calendar, Settings as SettingsIcon, Edit3, UserPlus, UserCheck, MoreHorizontal, Flag } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";

export default function ProfileHeader({
  name,
  handle,
  avatar,
  bio,
  location = "San Francisco, CA",
  joinedDate = "March 2023",
  roleBadge,
  postsCount,
  followersCount,
  followingCount,
  isCurrentUser = false,
  isFollowing = false,
  showQuickEdit = false,
  onFollowToggle,
  onReportUser,
  onSaveProfile,
}: {
  name: string;
  handle: string;
  avatar: string;
  bio: string;
  location?: string;
  joinedDate?: string;
  roleBadge?: string;
  postsCount: number;
  followersCount: number;
  followingCount: number;
  isCurrentUser?: boolean;
  isFollowing?: boolean;
  showQuickEdit?: boolean;
  onFollowToggle?: () => void;
  onReportUser?: () => void;
  onSaveProfile?: (data: { name: string; bio: string; location: string }) => void;
}) {
  const [editOpen, setEditOpen] = useState(false);
  const [draftName, setDraftName] = useState(name);
  const [draftBio, setDraftBio] = useState(bio);
  const [draftLocation, setDraftLocation] = useState(location);

  const handleSave = (e: React.FormEvent) => {
  e.preventDefault();
  if (onSaveProfile) {
  onSaveProfile({
  name: draftName.trim() || name,
  bio: draftBio.trim() || bio,
  location: draftLocation.trim() || location,
  });
  }
  setEditOpen(false);
  };
  return (
    <Card className="bg-card border-border overflow-hidden">
    <div className="h-28 sm:h-36 bg-gradient-to-r from-indigo-700 via-indigo-600 to-blue-500" />
    <CardContent className="px-5 sm:px-6 pb-6">
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-10 sm:-mt-12 mb-4">
    <Avatar className="h-20 w-20 sm:h-24 sm:w-24 border-4 border-card shadow-md">
    <AvatarImage src={avatar} alt={name} />
    <AvatarFallback className="text-lg font-semibold">
    {name.slice(0, 2).toUpperCase()}
    </AvatarFallback>
    </Avatar>

    <div className="flex flex-wrap items-center gap-2">
    {isCurrentUser ? (
    <>
    {showQuickEdit ? (
    <Dialog open={editOpen} onOpenChange={setEditOpen}>
    <DialogTrigger asChild>
    <Button variant="outline" size="sm" className="gap-1.5">
    <Edit3 className="h-4 w-4" />
    <span>Quick Edit</span>
    </Button>
    </DialogTrigger>
    <DialogContent>
    <DialogHeader>
    <DialogTitle>Edit Profile</DialogTitle>
    </DialogHeader>
    <form onSubmit={handleSave} className="flex flex-col gap-4 pt-2">
    <div className="flex flex-col gap-1.5">
    <Label htmlFor="profile-name">Display Name</Label>
    <Input
    id="profile-name"
    value={draftName}
    onChange={(e) => setDraftName(e.target.value)}
    />
    </div>
    <div className="flex flex-col gap-1.5">
    <Label htmlFor="profile-location">Location</Label>
    <Input
    id="profile-location"
    value={draftLocation}
    onChange={(e) => setDraftLocation(e.target.value)}
    />
    </div>
    <div className="flex flex-col gap-1.5">
    <Label htmlFor="profile-bio">Bio</Label>
    <Textarea
    id="profile-bio"
    rows={3}
    value={draftBio}
    onChange={(e) => setDraftBio(e.target.value)}
    />
    </div>
    <div className="flex justify-end gap-2">
    <Button type="button" variant="ghost" onClick={() => setEditOpen(false)}>
    Cancel
    </Button>
    <Button type="submit">Save Changes</Button>
    </div>
    </form>
    </DialogContent>
    </Dialog>
    ) : null}
    <Button variant="default" size="sm" asChild className="gap-1.5">
    <Link to="/settings">
    <SettingsIcon className="h-4 w-4" />
    <span>Edit Settings</span>
    </Link>
    </Button>
    </>
    ) : (
    <>
    <Button
    type="button"
    size="sm"
    variant={isFollowing ? "secondary" : "default"}
    onClick={onFollowToggle}
    className="gap-1.5"
    >
    {isFollowing ? (
    <>
    <UserCheck className="h-4 w-4" />
    <span>Following</span>
    </>
    ) : (
    <>
    <UserPlus className="h-4 w-4" />
    <span>Follow</span>
    </>
    )}
    </Button>
    <DropdownMenu>
    <DropdownMenuTrigger asChild>
    <Button type="button" variant="outline" size="icon" aria-label="More profile options" className="h-9 w-9">
    <MoreHorizontal className="h-4 w-4" />
    </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end">
    <DropdownMenuItem onClick={onReportUser} className="gap-2 text-destructive">
    <Flag className="h-4 w-4" />
    <span>Report user</span>
    </DropdownMenuItem>
    </DropdownMenuContent>
    </DropdownMenu>
    </>
    )}
    </div>
    </div>

    <div className="flex flex-col gap-2">
    <div className="flex items-center gap-2 flex-wrap">
    <h1 className="text-xl sm:text-2xl font-bold text-foreground">{name}</h1>
    {roleBadge && (
    <Badge variant="secondary" className="text-xs">
    {roleBadge}
    </Badge>
    )}
    </div>
    <p className="text-sm text-muted-foreground">@{handle}</p>
    <p className="text-sm text-foreground leading-relaxed max-w-2xl mt-1">{bio}</p>

    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground mt-2">
    {location && (
    <span className="inline-flex items-center gap-1.5">
    <MapPin className="h-3.5 w-3.5" />
    {location}
    </span>
    )}
    {joinedDate && (
    <span className="inline-flex items-center gap-1.5">
    <Calendar className="h-3.5 w-3.5" />
    Joined {joinedDate}
    </span>
    )}
    </div>

    <div className="flex flex-wrap items-center gap-6 pt-3 mt-2 border-t border-border">
    <div className="flex items-baseline gap-1.5">
    <span className="text-sm font-bold text-foreground">{postsCount}</span>
    <span className="text-xs text-muted-foreground">Posts</span>
    </div>
    <div className="flex items-baseline gap-1.5">
    <span className="text-sm font-bold text-foreground">{followersCount}</span>
    <span className="text-xs text-muted-foreground">Followers</span>
    </div>
    <div className="flex items-baseline gap-1.5">
    <span className="text-sm font-bold text-foreground">{followingCount}</span>
    <span className="text-xs text-muted-foreground">Following</span>
    </div>
    </div>
    </div>
    </CardContent>
    </Card>
  );
}

export { ProfileHeader };
