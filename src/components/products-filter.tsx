import { useState, useEffect } from "react"
import { Search, Filter, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface ProductsFilterProps {
  search: string
  setSearch: (search: string) => void
  category: string
  setCategory: (category: string) => void
  sortBy: string
  setSortBy: (sortBy: string) => void
  sortOrder: "asc" | "desc"
  setSortOrder: (order: "asc" | "desc") => void
  categories: string[]
}

export function ProductsFilter({
  search,
  setSearch,
  category,
  setCategory,
  sortBy,
  setSortBy,
  sortOrder,
  setSortOrder,
  categories,
}: ProductsFilterProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [localSearch, setLocalSearch] = useState(search)

  // Update search immediately without double calls
  const handleSearchInputChange = (value: string) => {
    setLocalSearch(value)
    // Use setTimeout to prevent multiple rapid calls
    setTimeout(() => {
      setSearch(value)
    }, 0)
  }

  // Update local search when parent search changes
  useEffect(() => {
    setLocalSearch(search)
  }, [search])

  const sortOptions = [
    { value: "name", label: "Name" },
    { value: "sales", label: "Sales" },
    { value: "rating", label: "Rating" },
    { value: "price", label: "Price" },
    { value: "tryOnRate", label: "Try-On Rate" },
    { value: "conversionRate", label: "Conversion Rate" },
  ]

  const handleSortChange = (newSortBy: string) => {
    if (newSortBy === sortBy) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortBy(newSortBy)
      setSortOrder("desc")
    }
  }

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
      {/* Search */}
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          placeholder="Search products..."
          value={localSearch}
          onChange={(e) => handleSearchInputChange(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        {/* Category Filter */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              {category || "All Categories"}
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setCategory("")}>
              All Categories
            </DropdownMenuItem>
            {categories.map((cat) => (
              <DropdownMenuItem key={cat} onClick={() => setCategory(cat)}>
                {cat}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Sort */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              Sort: {sortOptions.find(opt => opt.value === sortBy)?.label}
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {sortOptions.map((option) => (
              <DropdownMenuItem
                key={option.value}
                onClick={() => handleSortChange(option.value)}
                className="flex items-center justify-between"
              >
                {option.label}
                {sortBy === option.value && (
                  <Badge variant="secondary" className="ml-2">
                    {sortOrder === "asc" ? "↑" : "↓"}
                  </Badge>
                )}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}

