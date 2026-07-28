import React, { useState, useEffect, useRef } from 'react';
import { DragDropContext } from '@hello-pangea/dnd';


import { useTripPlanner } from './hooks/useTripPlanner';
import { useTripState } from './hooks/useTripState';

// Core Components
import { Navbar } from './components/common/Navbar';
import { HeroSection } from './components/hero/HeroSection';
import { DestinationGrid } from './components/hero/DestinationGrid';
import { LoadingState } from './components/states/LoadingState';
import { ErrorCard } from './components/states/ErrorCard';
import { EmptyState } from './components/states/EmptyState';

// Itinerary Components
import { TripBannerHeader } from './components/itinerary/TripBannerHeader';
import { InsightGrid } from './components/itinerary/InsightGrid';
import { PackingListCard } from './components/itinerary/PackingListCard';
import { DayCard } from './components/itinerary/day/DayCard';

// Common Modals / Drawers
import { AddActivityModal } from './components/common/AddActivityModal';
import { ExportModal } from './components/common/ExportModal';
import { MapPreviewModal } from './components/common/MapPreviewModal';
import { SavedTripsDrawer } from './components/common/SavedTripsDrawer';
import { Footer } from './components/common/Footer';

// New Landing Sections
import { WhyChooseSection } from './components/landing/WhyChooseSection';
import { TravelTipsSection } from './components/landing/TravelTipsSection';
import { FaqSection } from './components/landing/FaqSection';

// Storage helpers
import { getSavedTrips, saveTripToStorage, deleteSavedTrip } from './utils/storage';

export default function App() {
  /* ─── Theme ─── */
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);
  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  /* ─── Ref: hero input card (for Edit Request scroll) ─── */
  const inputCardRef = useRef(null);

  /* ─── Trip Generation Hook ─── */
  const { trip, loading, error, generate, retry, resetError, setTrip } = useTripPlanner();

  /* ─── Interactive Mutations ─── */
  const {
    togglePackingItem,
    addPackingItem,
    deletePackingItem,
    toggleActivityCompleted,
    deleteActivity,
    reorderActivities,
    addActivity,
    updateNotes,
  } = useTripState(trip, setTrip);

  /* ─── Saved Trips ─── */
  const [savedTrips, setSavedTrips] = useState(() => getSavedTrips());
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);

  /* ─── Modal State ─── */
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [addModalConfig, setAddModalConfig] = useState({ isOpen: false, dayNumber: 1, slot: 'morning' });

  /* ─── Confetti on first trip load ─── */
  useEffect(() => {
    if (trip && !loading && !error) {
      const updated = saveTripToStorage(trip);
      setSavedTrips(updated);
    }
  }, [trip, loading, error]);

  /* ─── Handlers ─── */
  const handleSelectDestination = (dest) => {
    generate({
      prompt: dest.prompt,
      budgetInRupees: dest.defaultBudget,
      durationDays: dest.defaultDays,
      travelStyle: 'Balanced',
    });
    // Scroll to hero for progress feedback
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveTrip = (targetTrip) => {
    const updated = saveTripToStorage(targetTrip);
    setSavedTrips(updated);
  };

  const handleDeleteSavedTrip = (tripId) => {
    const updated = deleteSavedTrip(tripId);
    setSavedTrips(updated);
  };

  const handleOpenAddModal = (dayNumber, slot) => setAddModalConfig({ isOpen: true, dayNumber, slot });
  const handleCloseAddModal = () => setAddModalConfig((prev) => ({ ...prev, isOpen: false }));

  // Scroll back to hero input form when "Edit Request" is clicked
  const handleEditRequest = () => {
    resetError();
    if (inputCardRef.current) {
      inputCardRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  /* ─── Drag and Drop ─── */
  const handleDragEnd = (result) => {
    const { destination, source } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;
    const match = source.droppableId.match(/day_(\d+)_slot_(\w+)/);
    if (!match) return;
    const dayNumber = parseInt(match[1], 10);
    const slot = match[2];
    reorderActivities(dayNumber, slot, source.index, destination.index);
  };

  const isCurrentTripSaved = trip ? savedTrips.some((t) => t.id === trip.id) : false;

  /* ─── Sample trip loader ─── */
  const loadSampleTrip = () => {
    handleSelectDestination({
      prompt: 'Plan a 5-day trip to Goa with a budget of ₹35,000 including beaches and watersports.',
      defaultBudget: '35000',
      defaultDays: 5,
      travelStyle: 'Balanced',
    });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', transition: 'var(--transition-theme)' }}>
      {/* ── Sticky Navbar ── */}
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenSavedDrawer={() => setIsSavedDrawerOpen(true)}
        savedCount={savedTrips.length}
      />

      <main style={{ flex: 1 }}>
        {/* ── Hero Section (with ref for Edit Request scroll) ── */}
        <HeroSection onGenerate={generate} loading={loading} inputCardRef={inputCardRef} />

        {/* ── Loading State ── */}
        {loading && <LoadingState />}

        {/* ── Error Card ── */}
        {!loading && error && (
          <ErrorCard
            error={error}
            onRetry={retry}
            onUseSample={loadSampleTrip}
            onEditRequest={handleEditRequest}
          />
        )}

        {/* ── Itinerary Result (full user flow) ── */}
        {!loading && !error && trip && (
          <div style={{ paddingTop: '3rem', paddingBottom: '4rem' }}>
            <div className="container" style={{ maxWidth: '1080px' }}>
              {/* 1. Trip Banner with Destination Photo */}
              <TripBannerHeader
                trip={trip}
                onOpenExport={() => setIsExportOpen(true)}
                onSaveTrip={handleSaveTrip}
                isSaved={isCurrentTripSaved}
                onOpenMap={() => setIsMapOpen(true)}
              />

              {/* 2. Overview Cards: Budget, Weather, Currency, Emergency Tips */}
              <InsightGrid trip={trip} />

              {/* 3. Packing Checklist */}
              <PackingListCard
                packingList={trip.packingList}
                onToggleItem={togglePackingItem}
                onAddItem={addPackingItem}
                onDeleteItem={deletePackingItem}
              />

              {/* 4. Day-by-Day Timeline Header */}
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.375rem', color: 'var(--color-text-heading)', marginBottom: '0.25rem', fontFamily: 'var(--font-display)' }}>
                  Day-by-Day Timeline & Activities
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                  Drag activities to reorder. Toggle hearts to favourite. Mark activities as completed.
                </p>
              </div>

              {/* 5. Draggable Day Cards */}
              <DragDropContext onDragEnd={handleDragEnd}>
                {trip.dailyItinerary.map((day) => (
                  <DayCard
                    key={day.dayNumber}
                    day={day}
                    onToggleComplete={toggleActivityCompleted}
                    onDeleteActivity={deleteActivity}
                    onOpenAddModal={handleOpenAddModal}
                    onUpdateNotes={updateNotes}
                  />
                ))}
              </DragDropContext>
            </div>
          </div>
        )}

        {/* ── Landing Sections (always visible when no trip active) ── */}
        {!trip && !loading && (
          <>
            {/* Popular Destinations Grid */}
            <DestinationGrid onSelectDestination={handleSelectDestination} />

            {/* Why Choose Trip Planner */}
            <WhyChooseSection />

            {/* Travel Tips */}
            <TravelTipsSection />

            {/* FAQ */}
            <FaqSection />
          </>
        )}

        {/* Empty state hint below sections when no trip */}
        {!loading && !error && !trip && <EmptyState />}
      </main>

      {/* ── Saved Trips Drawer ── */}
      <SavedTripsDrawer
        isOpen={isSavedDrawerOpen}
        onClose={() => setIsSavedDrawerOpen(false)}
        savedTrips={savedTrips}
        onLoadTrip={(t) => { setTrip(t); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        onDeleteTrip={handleDeleteSavedTrip}
      />

      {/* ── Add Activity Modal ── */}
      <AddActivityModal
        isOpen={addModalConfig.isOpen}
        onClose={handleCloseAddModal}
        dayNumber={addModalConfig.dayNumber}
        initialSlot={addModalConfig.slot}
        onAddActivity={addActivity}
      />

      {/* ── Export & Share Modal ── */}
      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        trip={trip}
      />

      {/* ── Map Preview Modal ── */}
      {trip && (
        <MapPreviewModal
          isOpen={isMapOpen}
          onClose={() => setIsMapOpen(false)}
          destination={trip.destination}
          dailyItinerary={trip.dailyItinerary}
        />
      )}

      {/* ── Footer ── */}
      <Footer />
    </div>
  );
}
