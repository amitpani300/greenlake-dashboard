
import {
  Box,
  Heading,
  Text,
  Button,
  CheckBox,
  DataTable,
  Pagination,
  Select,
  TextInput,
  Layer,
  Menu,
  Spinner,
} from "grommet";

import { Filter } from "grommet-icons";
import { useEffect, useState, type ReactNode } from "react";
import { useNotification } from "../components/Notification/useNotification";
import EmptyState from "../components/Emptystate/Emptystate";
import { getSolutions, type Solution } from "../services/solutionService";

type SolutionRow = Solution;

type SolutionColumn =
  | "name"
  | "category"
  | "offering"
  | "description";

const defaultColumnOrder: SolutionColumn[] = [
  "name",
  "category",
  "offering",
  "description",
];

const SolutionsPage = () => {
  const [solutionsData, setSolutionsData] = useState<SolutionRow[]>([]);
  const [isLoadingSolutions, setIsLoadingSolutions] = useState(true);
  const [solutionsError, setSolutionsError] = useState("");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(50);

  const pageSizeOptions = [5, 10, 20, 50];

  const [selectedRows, setSelectedRows] = useState<Array<string | number>>([]);

  const [showFilters, setShowFilters] = useState(false);
  const [showColumns, setShowColumns] = useState(false);

  // Applied filters
  const [selectedName, setSelectedName] = useState("All");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedOfferings, setSelectedOfferings] = useState<string[]>([]);

  // Temporary filter values
  const [pendingName, setPendingName] = useState("All");
  const [pendingCategories, setPendingCategories] = useState<string[]>([]);
  const [pendingOfferings, setPendingOfferings] = useState<string[]>([]);

  const { showNotification } = useNotification();

  useEffect(() => {
    let isCurrent = true;

    const loadSolutions = async () => {
      try {
        const solutions = await getSolutions();
        if (isCurrent) setSolutionsData(solutions);
      } catch (error) {
        if (isCurrent) {
          setSolutionsError(
            error instanceof Error
              ? error.message
              : "Unable to load solutions."
          );
        }
      } finally {
        if (isCurrent) setIsLoadingSolutions(false);
      }
    };

    void loadSolutions();

    return () => {
      isCurrent = false;
    };
  }, []);

  // Column customization
  const [visibleColumns, setVisibleColumns] =
    useState<SolutionColumn[]>(defaultColumnOrder);

  const [columnOrder, setColumnOrder] =
    useState<SolutionColumn[]>(defaultColumnOrder);

  const categories = [
    ...new Set(solutionsData.map((item) => item.category)),
  ];

  const offerings = [
    ...new Set(solutionsData.map((item) => item.offering)),
  ];

  const columnLabels: Record<SolutionColumn, string> = {
    name: "Solution Name",
    category: "Category",
    offering: "Offering",
    description: "Description",
  };

  // Filter data
  const filteredData = solutionsData.filter((item) => {
    const matchesSearch = Object.values(item)
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesName =
      selectedName === "All" || item.name === selectedName;

    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(item.category);

    const matchesOffering =
      selectedOfferings.length === 0 ||
      selectedOfferings.includes(item.offering);

    return (
      matchesSearch &&
      matchesName &&
      matchesCategory &&
      matchesOffering
    );
  });

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredData.length / rowsPerPage)
  );

  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedData = filteredData.slice(
    (safeCurrentPage - 1) * rowsPerPage,
    safeCurrentPage * rowsPerPage
  );

  // Row selection
  const allVisibleSelected =
    paginatedData.length > 0 &&
    paginatedData.every((item) => selectedRows.includes(item.id));

  const toggleAllRows = (checked: boolean) => {
    const visibleIds = paginatedData.map((item) => item.id);

    if (checked) {
      setSelectedRows((previous) => [
        ...new Set([...previous, ...visibleIds]),
      ]);
    } else {
      setSelectedRows((previous) =>
        previous.filter((id) => !visibleIds.includes(id))
      );
    }
  };

  const toggleRow = (id: string | number, checked: boolean) => {
    setSelectedRows((previous) =>
      checked
        ? previous.includes(id)
          ? previous
          : [...previous, id]
        : previous.filter((item) => item !== id)
    );
  };

  // Checkbox filter helper
  const toggleFilter = (
    value: string,
    current: string[],
    setter: (values: string[]) => void
  ) => {
    setter(
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
    );
  };

  // Open filters with currently applied values
  const openFilters = () => {
    setPendingName(selectedName);
    setPendingCategories([...selectedCategories]);
    setPendingOfferings([...selectedOfferings]);
    setShowFilters(true);
  };

  // Apply filters
  const applyFilters = () => {
    setSelectedName(pendingName);
    setSelectedCategories([...pendingCategories]);
    setSelectedOfferings([...pendingOfferings]);

    setSelectedRows([]);
    setCurrentPage(1);
    setShowFilters(false);
  };

  // Clear temporary filters
  const clearFilters = () => {
    setPendingName("All");
    setPendingCategories([]);
    setPendingOfferings([]);
  };

  // Reset applied filters
  const resetAppliedFilters = () => {
    setSelectedName("All");
    setSelectedCategories([]);
    setSelectedOfferings([]);

    setPendingName("All");
    setPendingCategories([]);
    setPendingOfferings([]);

    setSearch("");
    setSelectedRows([]);
    setCurrentPage(1);
  };

  // Column definitions
  const columnDefinitions: Record<
    SolutionColumn,
    {
      property: SolutionColumn;
      header: ReactNode;
      render: (item: SolutionRow) => ReactNode;
    }
  > = {
    name: {
      property: "name",
      header: "Solution",
      render: (item) => (
        <Text size="small" weight="bold">
          {item.name}
        </Text>
      ),
    },
    category: {
      property: "category",
      header: "Category",
      render: (item) => (
        <Text size="small">{item.category}</Text>
      ),
    },
    offering: {
      property: "offering",
      header: "Offering",
      render: (item) => (
        <Text size="small">{item.offering}</Text>
      ),
    },
    description: {
      property: "description",
      header: "Description",
      render: (item) => (
        <Box width={{ max: "480px" }}>
          <Text size="small" color="dark-3">
            {item.description}
          </Text>
        </Box>
      ),
    },
  };

  const columns = [
    {
      property: "id",
      header: (
        <CheckBox
          checked={allVisibleSelected}
          onChange={(event) => toggleAllRows(event.target.checked)}
        />
      ),
      render: (item: SolutionRow) => (
        <CheckBox
          checked={selectedRows.includes(item.id)}
          onChange={(event) =>
            toggleRow(item.id, event.target.checked)
          }
        />
      ),
    },
    ...columnOrder
      .filter((column) => visibleColumns.includes(column))
      .map((column) => columnDefinitions[column]),
  ];

  // Move columns
  const moveColumn = (
    index: number,
    direction: "up" | "down"
  ) => {
    setColumnOrder((previous) => {
      const updated = [...previous];
      const target = direction === "up" ? index - 1 : index + 1;

      if (target < 0 || target >= updated.length) {
        return previous;
      }

      [updated[index], updated[target]] = [
        updated[target],
        updated[index],
      ];

      return updated;
    });
  };

  const resetColumns = () => {
    setColumnOrder(defaultColumnOrder);
    setVisibleColumns(defaultColumnOrder);
  };

  // Actions
  const clearSelection = () => {
    setSelectedRows([]);
  };

  // Export selected solutions
  const exportSelected = () => {
    const selected = solutionsData.filter((item) =>
      selectedRows.includes(item.id)
    );

    if (selected.length === 0) return;

    const csvRows = [
      ["Solution Name", "Category", "Offering", "Description"],
      ...selected.map((item) => [
        item.name,
        item.category,
        item.offering,
        item.description,
      ]),
    ];

    const csv = csvRows
      .map((row) =>
        row
          .map((value) =>
            `"${String(value).replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "hpe-greenlake-solutions.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);

    showNotification({
      title: "Export successful",
      message: `${selected.length} solutions exported successfully.`,
      status: "normal",
    });
  };

  return (
    <>
      <Box
        gap="medium"
        width="100%"
        pad={{
          horizontal: "large",
          vertical: "medium",
        }}
      >
        {/* HPE GreenLake introduction */}
        <Box
          background="dark-1"
          pad={{ horizontal: "large", vertical: "large" }}
          gap="small"
          border={{
            side: "left",
            color: "brand",
            size: "medium",
          }}
        >
          <Text
            size="xsmall"
            color="white"
            weight="bold"
          >
            HPE GREENLAKE
          </Text>

          <Heading
            level={1}
            size="large"
            margin="none"
            color="white"
          >
            Solutions for a hybrid cloud world
          </Heading>

          <Box width={{ max: "850px" }}>
            <Text size="small" color="white">
              Discover HPE GreenLake solutions that simplify hybrid
              cloud operations, accelerate AI adoption, modernize
              infrastructure and connect your business from edge to cloud.
            </Text>
          </Box>
        </Box>

        {/* Portfolio highlights */}
        <Box
          direction="row"
          gap="medium"
          wrap
        >
          <Box
            flex="grow"
            background="white"
            border={{ color: "light-3" }}
            pad="medium"
            gap="xsmall"
          >
            <Text size="xsmall" color="dark-3">
              Portfolio solutions
            </Text>
            <Heading level={2} size="large" margin="none">
              {solutionsData.length}
            </Heading>
            <Text size="xsmall" color="dark-3">
              Explore HPE offerings
            </Text>
          </Box>

          <Box
            flex="grow"
            background="white"
            border={{ color: "light-3" }}
            pad="medium"
            gap="xsmall"
          >
            <Text size="xsmall" color="dark-3">
              Focus areas
            </Text>
            <Heading level={2} size="large" margin="none">
              {categories.length}
            </Heading>
            <Text size="xsmall" color="dark-3">
              Across the HPE portfolio
            </Text>
          </Box>

          <Box
            flex="grow"
            background="white"
            border={{ color: "light-3" }}
            pad="medium"
            gap="xsmall"
          >
            <Text size="xsmall" color="dark-3">
              Technology coverage
            </Text>
            <Heading level={2} size="large" margin="none">
              Edge to Cloud
            </Heading>
            <Text size="xsmall" color="dark-3">
              A unified experience
            </Text>
          </Box>
        </Box>

        {/* Solutions portfolio */}
        <Box
          background="white"
          pad="medium"
          gap="medium"
          width="100%"
          border={{ color: "light-3" }}
        >
          {/* Table heading */}
          <Box
            direction="row"
            align="center"
            justify="between"
            wrap
            gap="small"
          >
            <Box gap="xsmall">
              <Heading level={2} size="small" margin="none">
                Explore HPE GreenLake Solutions
              </Heading>

              <Text size="xsmall" color="dark-3">
                Explore solutions designed to simplify IT,
                unlock data insights and accelerate business transformation.
              </Text>
            </Box>

            {selectedRows.length > 0 ? (
              <Menu
                label="Actions"
                items={[
                  {
                    label: "Export selected",
                    onClick: exportSelected,
                  },
                  {
                    label: "Clear selection",
                    onClick: clearSelection,
                  },
                ]}
              />
            ) : (
              <Button
                label="Actions"
                secondary
                size="small"
                disabled
              />
            )}
          </Box>

          {/* Toolbar */}
          <Box
            direction="row"
            align="center"
            gap="small"
            wrap
          >
            <Box flex="grow" width={{ min: "180px" }}>
              <TextInput
                placeholder="Search GreenLake solutions..."
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setCurrentPage(1);
                }}
              />
            </Box>

            <Button
              icon={<Filter size="medium" />}
              tip="Filters"
              a11yTitle="Open filters"
              onClick={openFilters}
            />

            <Button
              label="Columns"
              secondary
              size="small"
              onClick={() => setShowColumns(true)}
            />
          </Box>

          {/* Record count and selection */}
          <Box
            direction="row"
            justify="between"
            align="center"
            wrap
          >
            <Text size="small" color="dark-3">
              Showing {filteredData.length} solutions
            </Text>

            {selectedRows.length > 0 && (
              <Text size="small" color="brand" weight="bold">
                {selectedRows.length} selected
              </Text>
            )}
          </Box>

          {/* Table, single pagination and empty state */}
          {isLoadingSolutions ? (
            <Box direction="row" align="center" gap="small" pad="medium">
              <Spinner size="small" />
              <Text size="small">Loading solutions...</Text>
            </Box>
          ) : solutionsError ? (
            <Box
              background="status-critical"
              pad="small"
              round="small"
            >
              <Text color="white" size="small">
                {solutionsError}
              </Text>
            </Box>
          ) : filteredData.length > 0 ? (
            <>
              <Box width="100%" overflow="auto">
                <DataTable
                  columns={columns}
                  data={paginatedData}
                  primaryKey="id"
                  sortable
                  fill="horizontal"
                />
              </Box>

              {/* Single pagination */}
              <Box
                direction="row"
                justify="between"
                align="center"
                wrap
                gap="medium"
                pad={{ top: "small" }}
              >
                <Box direction="row" align="center" gap="small">
                  <Text size="small" color="dark-3">
                    Items per page
                  </Text>

                  <Box width="80px">
                    <Select
                      size="small"
                      value={rowsPerPage}
                      options={pageSizeOptions}
                      onChange={({ option }) => {
                        setRowsPerPage(option);
                        setCurrentPage(1);
                      }}
                    />
                  </Box>
                </Box>

                <Pagination
                  numberItems={filteredData.length}
                  page={safeCurrentPage}
                  step={rowsPerPage}
                  size="small"
                  summary
                  onChange={({ page }) => setCurrentPage(page)}
                />
              </Box>
            </>
          ) : (
            <EmptyState
              type="search"
              title="No solutions found"
              description="We couldn't find any solutions matching your search or filters."
              actionLabel="Clear filters"
              onAction={resetAppliedFilters}
            />
          )}
        </Box>
      </Box>

      {/* RIGHT FILTER DRAWER */}
      {showFilters && (
        <Layer
          position="right"
          full="vertical"
          modal
          onEsc={() => setShowFilters(false)}
          onClickOutside={() => setShowFilters(false)}
        >
          <Box
            width="min(420px, 100vw)"
            height="100%"
            background="white"
            pad="medium"
            direction="column"
            gap="medium"
          >
            {/* Fixed header */}
            <Box
              direction="row"
              align="center"
              justify="between"
              flex={{ shrink: 0 }}
            >
              <Heading level={2} size="small" margin="none">
                Filters
              </Heading>

              <Button
                label="✕"
                plain
                onClick={() => setShowFilters(false)}
              />
            </Box>

            {/* Scrollable filter content */}
            <Box
              flex={{ grow: 1, shrink: 1 }}
              overflow="auto"
              gap="medium"
              pad={{ right: "small" }}
            >
              {/* Solution name */}
              <Box flex={{ shrink: 0 }} gap="small">
                <Text size="small" weight="bold">
                  Solution
                </Text>

                <Select
                  options={[
                    "All",
                    ...solutionsData.map((item) => item.name),
                  ]}
                  value={pendingName}
                  onChange={({ option }) => setPendingName(option)}
                />
              </Box>

              {/* Category */}
              <Box flex={{ shrink: 0 }} gap="small">
                <Text size="small" weight="bold">
                  Category
                </Text>

                {categories.map((item) => (
                  <CheckBox
                    key={item}
                    label={item}
                    checked={pendingCategories.includes(item)}
                    onChange={() =>
                      toggleFilter(
                        item,
                        pendingCategories,
                        setPendingCategories
                      )
                    }
                  />
                ))}
              </Box>

              {/* Offering */}
              <Box flex={{ shrink: 0 }} gap="small">
                <Text size="small" weight="bold">
                  Offering
                </Text>

                {offerings.map((item) => (
                  <CheckBox
                    key={item}
                    label={item}
                    checked={pendingOfferings.includes(item)}
                    onChange={() =>
                      toggleFilter(
                        item,
                        pendingOfferings,
                        setPendingOfferings
                      )
                    }
                  />
                ))}
              </Box>
            </Box>

            {/* Fixed footer */}
            <Box
              direction="row"
              gap="small"
              flex={{ shrink: 0 }}
              border={{ side: "top", color: "light-3", size: "1px" }}
              pad={{ top: "medium" }}
            >
              <Button
                label="Apply filters"
                primary
                size="small"
                onClick={applyFilters}
              />

              <Button
                label="Clear"
                secondary
                size="small"
                onClick={clearFilters}
              />
            </Box>
          </Box>
        </Layer>
      )}

      {/* RIGHT COLUMN CUSTOMIZATION DRAWER */}
      {showColumns && (
        <Layer
          position="right"
          full="vertical"
          modal
          onEsc={() => setShowColumns(false)}
          onClickOutside={() => setShowColumns(false)}
        >
          <Box
            width="min(420px, 100vw)"
            height="100%"
            pad="medium"
            gap="medium"
            background="white"
          >
            {/* Fixed header */}
            <Box
              direction="row"
              justify="between"
              align="center"
              flex={{ shrink: 0 }}
            >
              <Heading level={2} size="small" margin="none">
                Customize columns
              </Heading>

              <Button
                label="✕"
                plain
                onClick={() => setShowColumns(false)}
              />
            </Box>

            <Text size="small" color="dark-3">
              Select the columns to display and change their order.
            </Text>

            {/* Scrollable column options */}
            <Box
              flex={{ grow: 1, shrink: 1 }}
              overflow="auto"
              gap="medium"
              pad={{ right: "small" }}
            >
              {columnOrder.map((column, index) => (
                <Box
                  key={column}
                  direction="row"
                  justify="between"
                  align="center"
                  gap="small"
                >
                  <CheckBox
                    label={columnLabels[column]}
                    checked={visibleColumns.includes(column)}
                    disabled={
                      visibleColumns.length === 1 &&
                      visibleColumns.includes(column)
                    }
                    onChange={() => {
                      setVisibleColumns((previous) =>
                        previous.includes(column)
                          ? previous.filter((item) => item !== column)
                          : [...previous, column]
                      );
                    }}
                  />

                  <Box direction="row" gap="small">
                    <Button
                      label="↑"
                      plain
                      disabled={index === 0}
                      onClick={() => moveColumn(index, "up")}
                    />

                    <Button
                      label="↓"
                      plain
                      disabled={index === columnOrder.length - 1}
                      onClick={() => moveColumn(index, "down")}
                    />
                  </Box>
                </Box>
              ))}
            </Box>

            {/* Fixed footer */}
            <Box
              direction="row"
              gap="small"
              flex={{ shrink: 0 }}
              border={{ side: "top", color: "light-3", size: "1px" }}
              pad={{ top: "medium" }}
            >
              <Button
                label="Reset"
                secondary
                size="small"
                onClick={resetColumns}
              />

              <Button
                label="Done"
                primary
                size="small"
                onClick={() => setShowColumns(false)}
              />
            </Box>
          </Box>
        </Layer>
      )}
    </>
  );
};

export default SolutionsPage;
