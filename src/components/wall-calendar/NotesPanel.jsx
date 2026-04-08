import { formatRangeDisplay } from "../../utils/dateRange.js";
import { useWallCalendarUi } from "../../context/WallCalendarContext.jsx";

/**
 * @param {{
 *   rangeStart: Date | null,
 *   rangeEnd: Date | null,
 *   noteInput: string,
 *   onNoteInputChange: (value: string) => void,
 *   onSaveNote: () => void,
 *   onDeleteNote: (key: string, index: number) => void,
 *   notes: Record<string, string[]>,
 * }} props
 */
export const NotesPanel = ({
  rangeStart,
  rangeEnd,
  noteInput,
  onNoteInputChange,
  onSaveNote,
  onDeleteNote,
  notes,
}) => {
  const { colors } = useWallCalendarUi();
  const allNoteKeys = Object.keys(notes);
  const rangeLabel = formatRangeDisplay(rangeStart, rangeEnd);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      onSaveNote();
    }
  };

  return (
    <div
      style={{
        background: colors.card,
        borderRadius: 16,
        border: `1px solid ${colors.cardBorder}`,
        padding: "16px 20px",
        flex: 1,
      }}
    >
      <div
        style={{
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: "0.1em",
          color: colors.muted,
          textTransform: "uppercase",
          marginBottom: 12,
        }}
      >
        Notes
      </div>

      {rangeStart ? (
        <div style={{ marginBottom: 12 }}>
          <div
            style={{
              fontSize: 12,
              color: colors.accent,
              fontWeight: 500,
              marginBottom: 8,
            }}
          >
            📅 {rangeLabel}
          </div>
          <textarea
            value={noteInput}
            onChange={(e) => onNoteInputChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Add a note for ${rangeLabel}…`}
            aria-label={`Note for ${rangeLabel}`}
            style={{
              width: "100%",
              minHeight: 80,
              background: colors.noteBg,
              border: `1px solid ${colors.borderLight}`,
              borderRadius: 10,
              padding: "10px 12px",
              fontSize: 13,
              color: colors.text,
              fontFamily: "inherit",
              resize: "vertical",
              outline: "none",
              boxSizing: "border-box",
              transition: "border 0.2s",
            }}
          />
          <button
            type="button"
            onClick={onSaveNote}
            style={{
              marginTop: 8,
              width: "100%",
              background: colors.accent,
              border: "none",
              borderRadius: 10,
              padding: "9px 0",
              color: "#fff",
              fontWeight: 600,
              fontSize: 13,
              cursor: "pointer",
              fontFamily: "inherit",
              transition: "opacity 0.15s",
            }}
          >
            Save Note ⌘↩
          </button>
        </div>
      ) : (
        <div
          style={{
            fontSize: 13,
            color: colors.muted,
            textAlign: "center",
            padding: "24px 0",
          }}
        >
          Select a date or range
          <br />
          to add notes
        </div>
      )}

      {allNoteKeys.length > 0 && (
        <div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.1em",
              color: colors.muted,
              textTransform: "uppercase",
              margin: "12px 0 8px",
            }}
          >
            All Notes ({allNoteKeys.length})
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              maxHeight: 240,
              overflowY: "auto",
            }}
          >
            {allNoteKeys.map((key) => (
              <div
                key={key}
                style={{
                  background: colors.noteCard,
                  borderRadius: 10,
                  padding: "10px 12px",
                  border: `1px solid ${colors.borderLight}`,
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    color: colors.accent,
                    fontWeight: 600,
                    marginBottom: 6,
                    letterSpacing: "0.05em",
                  }}
                >
                  {key.includes("__")
                    ? `${new Date(key.split("__")[0]).toLocaleDateString()} → ${new Date(key.split("__")[1]).toLocaleDateString()}`
                    : new Date(key).toLocaleDateString()}
                </div>
                {(notes[key] || []).map((note, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 6,
                      marginBottom: 4,
                    }}
                  >
                    <span
                      style={{
                        flex: 1,
                        fontSize: 12,
                        color: colors.text,
                        lineHeight: 1.5,
                      }}
                    >
                      {note}
                    </span>
                    <button
                      type="button"
                      onClick={() => onDeleteNote(key, i)}
                      aria-label={`Delete note ${i + 1}`}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: colors.muted,
                        fontSize: 14,
                        padding: 0,
                        lineHeight: 1,
                      }}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
