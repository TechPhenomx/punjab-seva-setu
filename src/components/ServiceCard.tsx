import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  category: string;
  onClick?: () => void;
}

const ServiceCard = ({ title, description, icon: Icon, category, onClick }: ServiceCardProps) => {
  return (
    <Card className="h-full hover:shadow-card transition-all duration-300 hover:-translate-y-1 bg-gradient-card border-0">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between mb-2">
          <div className="p-3 rounded-lg bg-primary/10">
            <Icon className="h-6 w-6 text-primary" />
          </div>
          <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded-full">
            {category}
          </span>
        </div>
        <CardTitle className="text-lg font-semibold text-foreground">{title}</CardTitle>
        <CardDescription className="text-sm text-muted-foreground line-clamp-2">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <Button 
          className="w-full bg-gradient-primary hover:opacity-90 shadow-button" 
          onClick={onClick}
        >
          Apply Now
        </Button>
      </CardContent>
    </Card>
  );
};

export default ServiceCard;