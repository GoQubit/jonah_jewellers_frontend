"use client"

import { Button } from "@/components/ui/buttons/Button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useState } from "react"
import { AiFillGold } from "react-icons/ai"
import { HiOutlineDocumentText } from "react-icons/hi2"
import { IoChevronDown } from "react-icons/io5"
import MetalDetails from "./MetalDetails"

interface ProductTabsProps {
  metalDetails: any
  description: string
  priceBreakup: any
  productCategory: string,
  coverimage: string
}

// One expandable panel. Height animates with the CSS grid 0fr -> 1fr trick, so it
// opens/closes like a smooth shutter without measuring the content.
function DetailPanel({
  title,
  icon,
  open,
  onToggle,
  children,
}: {
  title: string
  icon: React.ReactNode
  open: boolean
  onToggle: () => void
  children: React.ReactNode
}) {
  const ease = "duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
  return (
    <div
      className={`relative rounded-3xl bg-white border transition-all ${ease} ${
        open
          ? "border-gold-300 shadow-[0_18px_40px_-18px_rgba(168,116,31,0.55)]"
          : "border-gold-100 shadow-card hover:border-gold-200"
      }`}
    >
      {/* gold accent bar that grows when the panel opens */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-6 w-1 rounded-r-full bg-gradient-to-b from-gold-300 to-brand transition-all ${ease} ${
          open ? "h-[calc(100%-48px)] opacity-100" : "h-0 opacity-0"
        }`}
      />
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-4 px-5 md:px-6 py-4 md:py-5 text-left"
      >
        <span className="flex items-center gap-3">
          <span
            className={`w-10 h-10 rounded-full grid place-items-center text-lg transition-all ${ease} ${
              open ? "bg-gradient-gold text-wine shadow-[0_6px_16px_-6px_rgba(201,151,58,0.8)]" : "bg-gold-100 text-brand"
            }`}
          >
            {icon}
          </span>
          <span className={`font-besley font-semibold text-lg transition-colors ${ease} ${open ? "text-wine" : "text-ink"}`}>{title}</span>
        </span>
        <span
          className={`w-9 h-9 rounded-full grid place-items-center border transition-all ${ease} ${
            open ? "rotate-180 bg-wine border-wine text-gold-300" : "bg-white border-gold-200 text-brand"
          }`}
        >
          <IoChevronDown />
        </span>
      </button>

      <div className={`grid transition-[grid-template-rows] ${ease} ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <div
            className={`px-5 md:px-6 pb-5 md:pb-6 origin-top transition-all ${ease} ${
              open ? "opacity-100 translate-y-0 scale-y-100" : "opacity-0 -translate-y-2 scale-y-95"
            }`}
          >
            <div className="h-px bg-gradient-to-r from-gold-200 via-gold-100 to-transparent mb-4" />
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ProductTabs({ metalDetails, description, priceBreakup, productCategory, coverimage }: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState("details")
  const [activeDetailsTab, setActiveDetailsTab] = useState<string | null>("metal")
  const toggle = (tab: string) => setActiveDetailsTab((cur) => (cur === tab ? null : tab))


  return (
    <div className="mb-12">
      <div className="text-center mb-8">
        <p className="jj-eyebrow text-brand">Know your piece</p>
        <h2 className="mt-2 font-besley font-semibold text-2xl md:text-3xl text-ink">Jewellery Details</h2>
        <div className="mx-auto mt-3 flex items-center justify-center gap-3" aria-hidden="true">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold-400" />
          <span className="w-1.5 h-1.5 rotate-45 bg-gold-400" />
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold-400" />
        </div>
      </div>

      {/* Tab Navigation */}
      {/* <div className="flex justify-center mb-8">
        <Button
          variant={activeTab === "details" ? "brand-solid" : "brand-outline"}
          onClick={() => setActiveTab("details")}
          className={`${activeTab === "details" ? "bg-brand hover:bg-brandDark" : ""} text-base md:text-xl rounded-r-none px-4 md:px-8 `}
        >
          Product Details
        </Button>
        <Button
          variant={activeTab === "price" ? "brand-solid" : "brand-outline"}
          onClick={() => setActiveTab("price")}
          className={`${activeTab === "price" ? "bg-brand hover:bg-brandDark" : ""}  
          text-base md:text-xl rounded-l-none  px-4 md:px-8`}
        >
          Price Breakup
        </Button>
      </div> */}


      {/* Tab Content */}
      <div className="flex gap-8 items-start">
        <div className="w-full md:w-[60%]">
          {activeTab === "details" && (
            <div className="flex flex-col gap-4">
              <DetailPanel
                title="Metal Details"
                icon={<AiFillGold />}
                open={activeDetailsTab === "metal"}
                onToggle={() => toggle("metal")}
              >
                {/* key replays the staggered tile animation each time it opens */}
                <MetalDetails
                  key={activeDetailsTab === "metal" ? "open" : "closed"}
                  productCategory={productCategory}
                  metalDetails={metalDetails}
                  animate={activeDetailsTab === "metal"}
                />
              </DetailPanel>

              <DetailPanel
                title="Description"
                icon={<HiOutlineDocumentText />}
                open={activeDetailsTab === "description"}
                onToggle={() => toggle("description")}
              >
                <p className="font-nunito text-[15px] leading-relaxed text-ink/80 whitespace-pre-line">
                  {description?.trim() ? description : "Description coming soon."}
                </p>
              </DetailPanel>
            </div>
          )}

          {activeTab === "price" && (
            <div className="border rounded-lg overflow-hidden font-nunito">
              <Table>
                <TableHeader>
                  <TableRow className="bg-cream ">
                    <TableHead className=" ">Product Details</TableHead>
                    <TableHead className=" ">Rate</TableHead>
                    <TableHead className=" ">Weight</TableHead>
                    <TableHead className=" ">Discount</TableHead>
                    <TableHead className=" text-right">Value</TableHead>
                  </TableRow>
                </TableHeader>
                {/* <TableBody>
                  {priceBreakup.map((item, index) => (
                    <TableRow
                      key={index}
                      className={item.item === "Grand Total" ? "bg-cream font-medium border-t-2" : ""}
                    >
                      <TableCell className={item.item === "Grand Total" ? "font-bold" : "font-medium"}>
                        {item.item}
                      </TableCell>
                      <TableCell className="text-muted-foreground">{item.rate}</TableCell>
                      <TableCell className="text-muted-foreground">{item.weight}</TableCell>
                      <TableCell className="text-muted-foreground"> - </TableCell>
                      <TableCell
                        className={`text-right ${item.item === "Grand Total" ? "font-bold text-lg" : "font-medium"}`}
                      >
                        {item.value}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody> */}
              </Table>
            </div>
          )}

        </div>

        <div className="hidden md:flex w-[40%] justify-center">
          <div className="group relative w-full max-w-[340px] aspect-square rounded-3xl overflow-hidden shadow-[0_20px_45px_-20px_rgba(58,11,22,0.45)] ring-1 ring-gold-200">
            <img
              src={coverimage || "/images/productsImgs/1.png"}
              alt="Product detail"
              className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-wine/30 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  )
}
