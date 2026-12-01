import { useState } from "react";
import { Image as ImageIcon, Send, Sparkles, X } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Textarea } from "./ui/textarea";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

export default function PostComposer({
  placeholder = "What's on your mind today?",
  allowImage = true,
  authorName = "Maya Lin",
  authorAvatar = "",
  onSubmitPost,
}: {
  placeholder?: string;
  allowImage?: boolean;
  authorName?: string;
  authorAvatar?: string;
  onSubmitPost?: (data: { content: string; category: string; imageUrl?: string }) => void;
}) {
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("General");
  const [showImageInput, setShowImageInput] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  if (!content.trim()) return;
  if (onSubmitPost) {
  onSubmitPost({
  content: content.trim(),
  category,
  imageUrl: imageUrl.trim() || undefined,
  });
  }
  setContent("");
  setImageUrl("");
  setShowImageInput(false);
  setSubmitted(true);
  window.setTimeout(() => setSubmitted(false), 2200);
  };
  return (
    <Card className="bg-card border-border">
    <CardContent className="p-4 sm:p-5">
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
    <div className="flex items-start gap-3">
    <Avatar className="h-10 w-10 border border-border shrink-0">
    <AvatarImage src={authorAvatar} alt={authorName} />
    <AvatarFallback>{authorName.slice(0, 2).toUpperCase()}</AvatarFallback>
    </Avatar>
    <div className="flex-1 min-w-0 flex flex-col gap-2">
    <Textarea
    value={content}
    onChange={(e) => setContent(e.target.value)}
    placeholder={placeholder}
    rows={3}
    className="resize-none bg-background border-input text-sm"
    />
    {showImageInput && allowImage && (
    <div className="flex items-center gap-2">
    <Input
    type="url"
    value={imageUrl}
    onChange={(e) => setImageUrl(e.target.value)}
    placeholder="Paste an image URL (https://...)"
    className="h-9 text-sm"
    />
    <Button
    type="button"
    size="icon"
    variant="ghost"
    onClick={() => {
    setShowImageInput(false);
    setImageUrl("");
    }}
    aria-label="Remove image URL"
    className="h-9 w-9 shrink-0 text-muted-foreground"
    >
    <X className="h-4 w-4" />
    </Button>
    </div>
    )}
    </div>
    </div>

    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border">
    <div className="flex flex-wrap items-center gap-2">
    {allowImage && (
    <Button
    type="button"
    variant="outline"
    size="sm"
    onClick={() => setShowImageInput((prev) => !prev)}
    className="h-8 gap-1.5 text-xs"
    >
    <ImageIcon className="h-3.5 w-3.5 text-primary" />
    <span>{showImageInput ? "Hide Photo" : "Add Photo"}</span>
    </Button>
    )}
    <Select value={category} onValueChange={setCategory}>
    <SelectTrigger className="h-8 w-[140px] text-xs">
    <SelectValue placeholder="Topic" />
    </SelectTrigger>
    <SelectContent>
    <SelectItem value="General">General</SelectItem>
    <SelectItem value="Photography">Photography</SelectItem>
    <SelectItem value="Design">Design</SelectItem>
    <SelectItem value="Technology">Technology</SelectItem>
    <SelectItem value="Community">Community</SelectItem>
    </SelectContent>
    </Select>
    </div>

    <div className="flex items-center gap-3">
    {submitted && (
    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
    <Sparkles className="h-3.5 w-3.5" />
    Posted to feed
    </span>
    )}
    <Button type="submit" size="sm" disabled={!content.trim()} className="h-8 gap-1.5 px-4">
    <Send className="h-3.5 w-3.5" />
    <span>Post</span>
    </Button>
    </div>
    </div>
    </form>
    </CardContent>
    </Card>
  );
}

export { PostComposer };
