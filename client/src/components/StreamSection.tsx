import { useStreamStatus } from "@/hooks/use-stream";
import ReactPlayer from "react-player";
import { Badge } from "@/components/ui/badge";
import { Eye, Signal, WifiOff } from "lucide-react";
import { motion } from "framer-motion";

export function StreamSection() {
  const { data: status, isLoading } = useStreamStatus();

  return (
    <section id="stream" className="py-20 bg-background relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-display font-bold text-foreground">Live Construction Feed</h2>
            <p className="text-muted-foreground mt-2">Watch the progress in real-time. We have nothing to hide.</p>
          </div>
          
          <div className="flex items-center gap-3">
            {status?.isLive ? (
              <>
                <Badge variant="destructive" className="animate-pulse px-3 py-1 text-sm font-semibold tracking-wide uppercase">
                  <span className="w-2 h-2 bg-white rounded-full mr-2" />
                  Live Now
                </Badge>
                <div className="flex items-center gap-2 text-sm text-muted-foreground bg-card px-3 py-1 rounded-full border border-border">
                  <Eye className="w-4 h-4" />
                  <span>{status.viewerCount} watching</span>
                </div>
              </>
            ) : (
              <Badge variant="secondary" className="px-3 py-1 text-sm font-medium">
                <WifiOff className="w-3 h-3 mr-2" />
                Offline
              </Badge>
            )}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl overflow-hidden shadow-2xl bg-black aspect-video relative group"
        >
          {status?.isLive ? (
            <ReactPlayer
              url="https://www.youtube.com/watch?v=jfKfPfyJRdk" // Placeholder lofi stream for demo
              width="100%"
              height="100%"
              playing
              muted
              controls
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900 text-white">
              <Signal className="w-16 h-16 text-zinc-700 mb-4" />
              <h3 className="text-xl font-medium text-zinc-400">Stream is currently offline</h3>
              <p className="text-zinc-600 mt-2">Construction hours: Mon-Fri, 8am - 5pm EST</p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
