import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, MessageCircle, Share2, Trash2, Check, UserPlus, UserCheck, ExternalLink } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { cn } from "../lib/utils";

export default function PostCard({
  post,
  onLike,
  onFollowToggle,
  onDelete,
  showFollowButton = false,
  showDeleteButton = false,
}: {
  post: {
    id: string;
    authorName: string;
    authorHandle: string;
    authorAvatar: string;
    createdAt: string;
    category?: string;
    content: string;
    image?: string;
    likes: number;
    commentsCount: number;
    isLiked?: boolean;
    isFollowing?: boolean;
  };
  onLike?: (id: string) => void;
  onFollowToggle?: (handle: string) => void;
  onDelete?: (id: string) => void;
  showFollowButton?: boolean;
  showDeleteButton?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
  setCopied(true);
  window.setTimeout(() => setCopied(false), 1800);
  };
  return (
    <Card className="bg-card border-border overflow-hidden transition-shadow hover:shadow-md">
    <CardHeader className="flex flex-row items-start justify-between gap-3 pb-3">
    <div className="flex items-center gap-3 min-w-0">
    <Link to={`/profile/${post.authorHandle}`} className="shrink-0">
    <Avatar className="h-10 w-10 border border-border">
    <AvatarImage src={post.authorAvatar} alt={post.authorName} />
    <AvatarFallback>{post.authorName.slice(0, 2).toUpperCase()}</AvatarFallback>
    </Avatar>
    </Link>
    <div className="min-w-0">
    <div className="flex items-center gap-2 flex-wrap">
    <Link
    to={`/profile/${post.authorHandle}`}
    className="text-sm font-semibold text-foreground hover:text-primary transition-colors truncate"
    >
    {post.authorName}
    </Link>
    <span className="text-xs text-muted-foreground truncate">@{post.authorHandle}</span>
    <span className="text-xs text-muted-foreground">· {post.createdAt}</span>
    </div>
    {post.category && (
    <Badge variant="secondary" className="mt-1 text-xs font-medium">
    {post.category}
    </Badge>
    )}
    </div>
    </div>
    <div className="flex items-center gap-2 shrink-0">
    {showFollowButton && onFollowToggle && (
    <Button
    type="button"
    size="sm"
    variant={post.isFollowing ? "secondary" : "outline"}
    onClick={() => onFollowToggle(post.authorHandle)}
    className="h-8 gap-1.5 text-xs"
    >
    {post.isFollowing ? (
    <>
    <UserCheck className="h-3.5 w-3.5" />
    <span>Following</span>
    </>
    ) : (
    <>
    <UserPlus className="h-3.5 w-3.5" />
    <span>Follow</span>
    </>
    )}
    </Button>
    )}
    {showDeleteButton && onDelete && (
    <Button
    type="button"
    size="icon"
    variant="ghost"
    onClick={() => onDelete(post.id)}
    aria-label="Delete post"
    className="h-8 w-8 text-muted-foreground hover:text-destructive"
    >
    <Trash2 className="h-4 w-4" />
    </Button>
    )}
    </div>
    </CardHeader>

    <CardContent className="flex flex-col gap-3 pt-0 pb-3">
    <p className="text-sm text-foreground leading-relaxed whitespace-pre-line">{post.content}</p>
    {post.image && (
    <Link to={`/post/${post.id}`} className="block overflow-hidden rounded-xl border border-border bg-muted">
    <img
    src={post.image}
    alt={`Post by ${post.authorName}`}
    className="w-full max-h-80 object-cover transition-transform duration-300 hover:scale-[1.01]"
    />
    </Link>
    )}
    </CardContent>

    <CardFooter className="flex items-center justify-between border-t border-border pt-3 pb-3">
    <div className="flex items-center gap-1 sm:gap-2">
    <Button
    type="button"
    variant="ghost"
    size="sm"
    onClick={() => onLike && onLike(post.id)}
    className={cn(
    "h-8 gap-1.5 px-2.5 text-xs",
    post.isLiked ? "text-rose-600 dark:text-rose-400" : "text-muted-foreground hover:text-foreground"
    )}
    >
    <Heart className={cn("h-4 w-4", post.isLiked && "fill-current")} />
    <span>{post.likes}</span>
    </Button>
    <Button variant="ghost" size="sm" asChild className="h-8 gap-1.5 px-2.5 text-xs text-muted-foreground hover:text-foreground">
    <Link to={`/post/${post.id}`}>
    <MessageCircle className="h-4 w-4" />
    <span>{post.commentsCount}</span>
    </Link>
    </Button>
    <Button
    type="button"
    variant="ghost"
    size="sm"
    onClick={handleShare}
    className="h-8 gap-1.5 px-2.5 text-xs text-muted-foreground hover:text-foreground"
    >
    {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Share2 className="h-4 w-4" />}
    <span>{copied ? "Copied" : "Share"}</span>
    </Button>
    </div>
    <Button variant="ghost" size="sm" asChild className="h-8 gap-1 text-xs text-muted-foreground hover:text-primary">
    <Link to={`/post/${post.id}`}>
    <span>View thread</span>
    <ExternalLink className="h-3.5 w-3.5" />
    </Link>
    </Button>
    </CardFooter>
    </Card>
  );
}

export { PostCard };
