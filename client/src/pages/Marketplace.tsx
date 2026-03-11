import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShoppingCart, Search, TrendingUp, Filter } from "lucide-react";

export default function Marketplace() {
  const { user, isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Data Marketplace</h1>
          <p className="text-slate-400">Browse and purchase high-quality data from DePIN devices</p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
              <Input
                placeholder="Search data by type, device, or location..."
                className="pl-10 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
            </div>
            <Button className="bg-slate-700 hover:bg-slate-600">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>
        </div>

        {/* Market Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">Total Listings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">0</div>
              <p className="text-xs text-slate-500 mt-1">Available datasets</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">Total Volume</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">0 GB</div>
              <p className="text-xs text-slate-500 mt-1">Data available</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">Avg. Price</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">0</div>
              <p className="text-xs text-slate-500 mt-1">Per GB</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">Purchases</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">0</div>
              <p className="text-xs text-slate-500 mt-1">This month</p>
            </CardContent>
          </Card>
        </div>

        {/* Data Categories */}
        <Tabs defaultValue="all" className="space-y-4">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="all" className="data-[state=active]:bg-slate-700">
              All Data
            </TabsTrigger>
            <TabsTrigger value="video" className="data-[state=active]:bg-slate-700">
              4K Video
            </TabsTrigger>
            <TabsTrigger value="sensors" className="data-[state=active]:bg-slate-700">
              Sensor Data
            </TabsTrigger>
            <TabsTrigger value="mapping" className="data-[state=active]:bg-slate-700">
              Mapping
            </TabsTrigger>
            <TabsTrigger value="network" className="data-[state=active]:bg-slate-700">
              Network Data
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Empty State */}
              <div className="col-span-full">
                <Card className="bg-slate-800 border-slate-700">
                  <CardContent className="pt-12 pb-12">
                    <div className="text-center">
                      <ShoppingCart className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                      <p className="text-slate-400">No data listings available</p>
                      <p className="text-sm text-slate-500 mt-1">
                        Check back soon for new data from DePIN devices
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="video" className="space-y-4">
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="pt-12 pb-12">
                <div className="text-center">
                  <ShoppingCart className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400">No 4K video data available</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sensors" className="space-y-4">
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="pt-12 pb-12">
                <div className="text-center">
                  <ShoppingCart className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400">No sensor data available</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="mapping" className="space-y-4">
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="pt-12 pb-12">
                <div className="text-center">
                  <ShoppingCart className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400">No mapping data available</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="network" className="space-y-4">
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="pt-12 pb-12">
                <div className="text-center">
                  <ShoppingCart className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400">No network data available</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
