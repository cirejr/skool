import * as React from "react"
import {
  columnVisibilityFeature,
  createColumnHelper,
  createPaginatedRowModel,
  createSortedRowModel,
  FlexRender,
  rowPaginationFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_datetime,
  tableFeatures,
  useTable,
  type PaginationState,
  type SortingState,
} from "@tanstack/react-table"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Loading03Icon,
  Refresh01Icon,
  Search01Icon,
} from "@hugeicons/core-free-icons"

import { formatDate, formatPrice } from "@/lib/format"
import {
  REGISTRATION_STATUS_LABELS,
  type Registration,
  type RegistrationStatus,
} from "@/lib/types"
import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { Button } from "@workspace/ui/components/button"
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
  rowSortingFeature,
  paginatedRowModel: createPaginatedRowModel(),
  sortedRowModel: createSortedRowModel(),
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    datetime: sortFn_datetime,
  },
})

const columnHelper = createColumnHelper<typeof features, Registration>()
const STATUSES: RegistrationStatus[] = ["interested", "confirmed", "paid"]

export function RegistrationsTable({
  data,
  onRefresh,
  refreshing,
  onStatusChange,
  updatingId,
}: {
  data: Registration[]
  onRefresh?: () => void
  refreshing?: boolean
  onStatusChange?: (id: number, status: RegistrationStatus) => void
  updatingId?: number | null
}) {
  const [sorting, setSorting] = React.useState<SortingState>([
    { id: "created_at", desc: true },
  ])
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  })
  const [search, setSearch] = React.useState("")

  const filteredData = React.useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return data

    return data.filter((registration) =>
      [
        registration.prospect,
        registration.formation,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query)
    )
  }, [data, search])

  const columns = React.useMemo(
    () =>
      columnHelper.columns([
        columnHelper.accessor("prospect", {
          id: "prospect",
          header: "Prospect",
          cell: ({ row }) => (
            <div className="flex items-center gap-2.5">
              <Avatar className="size-7 rounded-full">
                <AvatarFallback className="rounded-full text-[10px]">
                  {initialsFromName(row.original.prospect)}
                </AvatarFallback>
              </Avatar>
              <div className="flex min-w-0 flex-col">
                <span className="truncate font-medium">
                  {row.original.prospect}
                </span>
              </div>
            </div>
          ),
        }),
        columnHelper.accessor("formation", {
          header: "Formation",
          cell: ({ row }) => (
            <span className="font-medium">{row.original.formation}</span>
          ),
        }),
        columnHelper.accessor("price", {
          header: "Montant",
          cell: ({ row }) => (
            <span className="tabular-nums">
              {formatPrice(row.original.price)}
            </span>
          ),
        }),
        columnHelper.accessor("status", {
          header: "Statut",
          cell: ({ row }) => {
            const isUpdating = updatingId === row.original.id

            return (
              <div className="flex items-center gap-2">
                <Select
                  value={row.original.status}
                  onValueChange={(value) =>
                    onStatusChange?.(
                      row.original.id,
                      value as RegistrationStatus
                    )
                  }
                  items={STATUSES.map((value) => ({
                    label: REGISTRATION_STATUS_LABELS[value],
                    value,
                  }))}
                  disabled={isUpdating}
                >
                  <SelectTrigger size="sm" className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {STATUSES.map((value) => (
                        <SelectItem key={value} value={value}>
                          {REGISTRATION_STATUS_LABELS[value]}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                {isUpdating ? (
                  <HugeiconsIcon
                    icon={Loading03Icon}
                    strokeWidth={2}
                    className="size-3.5 animate-spin text-muted-foreground"
                  />
                ) : null}
              </div>
            )
          },
        }),
        columnHelper.accessor("created_at", {
          header: "Date",
          sortFn: "datetime",
          cell: ({ row }) => (
            <span className="text-muted-foreground">
              {formatDate(row.original.created_at)}
            </span>
          ),
        }),
      ]),
    [onStatusChange, updatingId]
  )

  const table = useTable({
    features,
    data: filteredData,
    columns,
    state: { sorting, pagination },
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
  })

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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
              setPagination((current) => ({ ...current, pageIndex: 0 }))
            }}
            placeholder="Rechercher une inscription…"
            className="h-8 pl-8"
            aria-label="Rechercher une inscription"
          />
        </div>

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
                  <TableRow key={row.id}>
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
                    colSpan={columns.length}
                    className="h-24 text-center text-sm text-muted-foreground"
                  >
                    {data.length === 0
                      ? "Aucune inscription pour le moment."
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
          {table.getRowModel().rows.length} affiché(s) sur {filteredData.length}
        </p>

        <div className="flex items-center gap-2">
          <Label
            htmlFor="registrations-per-page"
            className="text-xs text-muted-foreground"
          >
            Lignes
          </Label>
          <Select
            value={`${pagination.pageSize}`}
            onValueChange={(value) => table.setPageSize(Number(value))}
            items={[10, 20, 30, 40, 50].map((pageSize) => ({
              label: `${pageSize}`,
              value: `${pageSize}`,
            }))}
          >
            <SelectTrigger
              size="sm"
              className="w-16"
              id="registrations-per-page"
            >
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

function initialsFromName(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

