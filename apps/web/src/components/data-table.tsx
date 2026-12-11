import * as React from "react"
import {
  columnVisibilityFeature,
  createColumnHelper,
  createPaginatedRowModel,
  createSortedRowModel,
  FlexRender,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_datetime,
  tableFeatures,
  useTable,
  type PaginationState,
  type RowSelectionState,
  type SortingState,
} from "@tanstack/react-table"
import { toast } from "sonner"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Calendar03Icon,
  Call02Icon,
  Copy01Icon,
  Mail01Icon,
  MoreVerticalCircle01Icon,
  Refresh01Icon,
  Search01Icon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons"

import { useIsMobile } from "@/hooks/use-mobile"
import { formatDate, fullName, initials } from "@/lib/format"
import { copyToClipboard } from "@/lib/clipboard"
import type { Prospect } from "@/lib/types"
import { buildWhatsAppUrl } from "@/lib/whatsapp"
import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import { Checkbox } from "@workspace/ui/components/checkbox"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@workspace/ui/components/drawer"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu"
import { Input } from "@workspace/ui/components/input"
import { Label } from "@workspace/ui/components/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select"
import { Separator } from "@workspace/ui/components/separator"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table"

const features = tableFeatures({
  columnVisibilityFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  paginatedRowModel: createPaginatedRowModel(),
  sortedRowModel: createSortedRowModel(),
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    datetime: sortFn_datetime,
  },
})

const columnHelper = createColumnHelper<typeof features, Prospect>()

function WhatsAppContactButton({
  prospect,
  variant = "icon",
}: {
  prospect: Prospect
  variant?: "icon" | "full"
}) {
  const url = buildWhatsAppUrl(prospect)
  if (!url) return null

  if (variant === "full") {
    return (
      <Button
        nativeButton={false}
        render={<a href={url} target="_blank" rel="noopener noreferrer" />}
        className="bg-[#1fa855] text-white hover:bg-[#178a44]"
      >
        <HugeiconsIcon icon={WhatsappIcon} strokeWidth={2} />
        Contacter sur WhatsApp
      </Button>
    )
  }

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      nativeButton={false}
      render={<a href={url} target="_blank" rel="noopener noreferrer" />}
      aria-label={`Contacter ${fullName(prospect)} sur WhatsApp`}
      title={`Contacter ${fullName(prospect)} sur WhatsApp`}
      className="text-[#1fa855] hover:bg-[#1fa855]/10 hover:text-[#178a44]"
    >
      <HugeiconsIcon icon={WhatsappIcon} strokeWidth={2} />
    </Button>
  )
}

async function copyValue(value: string, label: string) {
  if (await copyToClipboard(value)) {
    toast.success(`${label} copié.`)
  } else {
    toast.error("Impossible de copier.")
  }
}

function Detail({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="flex items-start gap-2">
      <div className="mt-0.5 text-muted-foreground">{icon}</div>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="truncate text-sm font-medium">{value}</p>
      </div>
    </div>
  )
}

function ProspectDrawer({ prospect }: { prospect: Prospect }) {
  const isMobile = useIsMobile()
  const formations = prospect.formations ?? []

  return (
    <Drawer swipeDirection={isMobile ? "down" : "right"}>
      <DrawerTrigger
        render={
          <Button
            variant="link"
            className="h-auto w-fit max-w-full justify-start p-0 text-left text-foreground"
          />
        }
      >
        <div className="flex items-center gap-2.5">
          <Avatar className="size-7 rounded-full">
            <AvatarFallback className="rounded-full text-[10px]">
              {initials(prospect)}
            </AvatarFallback>
          </Avatar>
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-medium">
              {fullName(prospect)}
            </span>
            <span className="truncate text-xs font-normal text-muted-foreground">
              {prospect.email}
            </span>
          </div>
        </div>
      </DrawerTrigger>

      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{fullName(prospect)}</DrawerTitle>
          <DrawerDescription>{prospect.email}</DrawerDescription>
        </DrawerHeader>

        <div className="flex flex-col gap-4 overflow-y-auto p-4 text-sm">
          <div className="grid gap-3 sm:grid-cols-2">
            <Detail
              icon={
                <HugeiconsIcon
                  icon={Call02Icon}
                  strokeWidth={2}
                  className="size-4"
                />
              }
              label="Téléphone"
              value={prospect.phone || "—"}
            />
            <Detail
              icon={
                <HugeiconsIcon
                  icon={Calendar03Icon}
                  strokeWidth={2}
                  className="size-4"
                />
              }
              label="Inscrit le"
              value={formatDate(prospect.created_at)}
            />
          </div>

          <Separator />

          <div className="flex flex-col gap-2">
            <p className="text-xs font-medium text-muted-foreground">
              Formations
            </p>
            {formations.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {formations.map((formation) => (
                  <Badge key={formation} variant="secondary">
                    {formation}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Pas encore inscrit à une formation.
              </p>
            )}
          </div>
        </div>

        <DrawerFooter>
          <WhatsAppContactButton prospect={prospect} variant="full" />
          <Button
            variant="outline"
            onClick={() => void copyValue(prospect.email, "Email")}
          >
            <HugeiconsIcon icon={Copy01Icon} strokeWidth={2} />
            Copier l'email
          </Button>
          <DrawerClose render={<Button variant="ghost" />}>Fermer</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

const columns = columnHelper.columns([
  columnHelper.display({
    id: "select",
    header: ({ table }) => (
      <div className="flex items-center justify-center">
        <Checkbox
          checked={table.getIsAllPageRowsSelected()}
          indeterminate={
            table.getIsSomePageRowsSelected() &&
            !table.getIsAllPageRowsSelected()
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Tout sélectionner"
        />
      </div>
    ),
    cell: ({ row }) => (
      <div className="flex items-center justify-center">
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Sélectionner la ligne"
        />
      </div>
    ),
    enableSorting: false,
    enableHiding: false,
  }),
  columnHelper.accessor("last_name", {
    id: "prospect",
    header: "Prospect",
    enableHiding: false,
    cell: ({ row }) => <ProspectDrawer prospect={row.original} />,
  }),
  columnHelper.accessor("phone", {
    header: "Téléphone",
    cell: ({ row }) => (
      <div className="flex items-center gap-1">
        <span className="text-muted-foreground">
          {row.original.phone || "—"}
        </span>
        <WhatsAppContactButton prospect={row.original} />
      </div>
    ),
  }),
  columnHelper.accessor("registration_count", {
    header: "Inscription",
    enableSorting: false,
    cell: ({ row }) => {
      const count = row.original.registration_count ?? 0

      if (count === 0) {
        return (
          <Badge variant="outline" className="text-muted-foreground">
            Non inscrit
          </Badge>
        )
      }

      return (
        <Badge variant="secondary">
          Inscrit{count > 1 ? ` · ${count}` : ""}
        </Badge>
      )
    },
  }),
  columnHelper.accessor("created_at", {
    header: "Inscrit le",
    sortFn: "datetime",
    cell: ({ row }) => (
      <span className="text-muted-foreground">
        {formatDate(row.original.created_at)}
      </span>
    ),
  }),
  columnHelper.display({
    id: "actions",
    cell: ({ row }) => (
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              className="text-muted-foreground"
            />
          }
        >
          <HugeiconsIcon icon={MoreVerticalCircle01Icon} strokeWidth={2} />
          <span className="sr-only">Actions</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          {buildWhatsAppUrl(row.original) ? (
            <DropdownMenuItem
              onClick={() => {
                const url = buildWhatsAppUrl(row.original)
                if (url) window.open(url, "_blank", "noopener,noreferrer")
              }}
            >
              <HugeiconsIcon
                icon={WhatsappIcon}
                strokeWidth={2}
                className="text-[#1fa855]"
              />
              Contacter sur WhatsApp
            </DropdownMenuItem>
          ) : null}
          <DropdownMenuItem
            onClick={() => void copyValue(row.original.email, "Email")}
          >
            <HugeiconsIcon icon={Mail01Icon} strokeWidth={2} />
            Copier l'email
          </DropdownMenuItem>
          {row.original.phone ? (
            <DropdownMenuItem
              onClick={() =>
                void copyValue(row.original.phone ?? "", "Téléphone")
              }
            >
              <HugeiconsIcon icon={Call02Icon} strokeWidth={2} />
              Copier le téléphone
            </DropdownMenuItem>
          ) : null}
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => void copyValue(fullName(row.original), "Nom")}
          >
            <HugeiconsIcon icon={Copy01Icon} strokeWidth={2} />
            Copier le nom
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
    enableSorting: false,
    enableHiding: false,
  }),
])

type ProspectFilter = "all" | "unconverted"

export function DataTable({
  data,
  onConvert,
  onRefresh,
  refreshing,
}: {
  data: Prospect[]
  onConvert?: (ids: string[]) => void
  onRefresh?: () => void
  refreshing?: boolean
}) {
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({})
  const [sorting, setSorting] = React.useState<SortingState>([
    { id: "created_at", desc: true },
  ])
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  })
  const [search, setSearch] = React.useState("")
  const [filter, setFilter] = React.useState<ProspectFilter>("all")

  const filteredData = React.useMemo(() => {
    const query = search.trim().toLowerCase()

    return data.filter((prospect) => {
      if (filter === "unconverted" && (prospect.registration_count ?? 0) > 0) {
        return false
      }

      if (!query) return true

      return [
        prospect.first_name,
        prospect.last_name,
        prospect.email,
        prospect.phone ?? "",
      ]
        .join(" ")
        .toLowerCase()
        .includes(query)
    })
  }, [data, filter, search])

  const table = useTable({
    features,
    data: filteredData,
    columns,
    state: {
      sorting,
      pagination,
      rowSelection,
    },
    getRowId: (row) => row.id,
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
  })

  const selectedIds = React.useMemo(
    () => Object.keys(rowSelection).filter((id) => rowSelection[id]),
    [rowSelection]
  )

  function resetTableView() {
    setRowSelection({})
    setPagination((current) => ({ ...current, pageIndex: 0 }))
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative w-full sm:max-w-xs">
            <HugeiconsIcon
              icon={Search01Icon}
              strokeWidth={2}
              className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value)
                resetTableView()
              }}
              placeholder="Rechercher un prospect…"
              className="h-8 pl-8"
              aria-label="Rechercher un prospect"
            />
          </div>

          <Select
            value={filter}
            onValueChange={(value) => {
              setFilter(value as ProspectFilter)
              resetTableView()
            }}
            items={[
              { label: "Tous les prospects", value: "all" },
              { label: "Non convertis", value: "unconverted" },
            ]}
          >
            <SelectTrigger size="sm" className="w-full sm:w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="all">Tous les prospects</SelectItem>
                <SelectItem value="unconverted">Non convertis</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          {onRefresh ? (
            <Button
              variant="outline"
              size="sm"
              onClick={onRefresh}
              disabled={refreshing}
            >
              <HugeiconsIcon
                icon={Refresh01Icon}
                strokeWidth={2}
                className={refreshing ? "animate-spin" : undefined}
              />
              <span className="hidden sm:inline">Actualiser</span>
            </Button>
          ) : null}

          <Button
            size="sm"
            onClick={() => onConvert?.(selectedIds)}
            disabled={selectedIds.length === 0}
          >
            Convertir
            {selectedIds.length > 0 ? ` (${selectedIds.length})` : ""}
          </Button>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/50">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id} colSpan={header.colSpan}>
                      {header.isPlaceholder ? null : header.column.getCanSort() ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="-ml-2 h-7 gap-1 text-muted-foreground hover:text-foreground"
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          <FlexRender header={header} />
                          <span aria-hidden>
                            {header.column.getIsSorted() === "asc"
                              ? "↑"
                              : header.column.getIsSorted() === "desc"
                                ? "↓"
                                : ""}
                          </span>
                        </Button>
                      ) : (
                        <FlexRender header={header} />
                      )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>

            <TableBody>
              {table.getRowModel().rows.length > 0 ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && "selected"}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        <FlexRender cell={cell} />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={table.getAllColumns().length}
                    className="h-24 text-center text-sm text-muted-foreground"
                  >
                    {data.length === 0
                      ? "Aucun prospect pour le moment."
                      : "Aucun résultat pour cette recherche."}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t pt-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          {selectedIds.length} sélectionné(s) ·{" "}
          {table.getRowModel().rows.length} affiché(s) sur {filteredData.length}
        </p>

        <div className="flex items-center gap-2">
          <Label
            htmlFor="rows-per-page"
            className="text-xs text-muted-foreground"
          >
            Lignes
          </Label>
          <Select
            value={`${pagination.pageSize}`}
            onValueChange={(value) => {
              table.setPageSize(Number(value))
            }}
            items={[10, 20, 30, 40, 50].map((pageSize) => ({
              label: `${pageSize}`,
              value: `${pageSize}`,
            }))}
          >
            <SelectTrigger size="sm" className="w-16" id="rows-per-page">
              <SelectValue placeholder={pagination.pageSize} />
            </SelectTrigger>
            <SelectContent side="top">
              <SelectGroup>
                {[10, 20, 30, 40, 50].map((pageSize) => (
                  <SelectItem key={pageSize} value={`${pageSize}`}>
                    {pageSize}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <span className="text-xs text-muted-foreground">
            Page {pagination.pageIndex + 1} /{" "}
            {Math.max(1, table.getPageCount())}
          </span>

          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            <span className="sr-only">Page précédente</span>
            <HugeiconsIcon icon={ArrowLeft01Icon} strokeWidth={2} />
          </Button>
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            <span className="sr-only">Page suivante</span>
            <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} />
          </Button>
        </div>
      </div>
    </div>
  )
}
