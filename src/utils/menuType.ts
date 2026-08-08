import type {
  Analytics,
  Action,
  CTA,
  Fee,
  FeeDetails,
  SLA,
  Availability,
  AggregatedDiscountInfoV3,
} from "./type";
// ==========================================================
// Root Response
// ==========================================================

export interface MenuApiResponse {
  statusCode?: number;
  data?: MenuData;
  tid?: string;
  sid?: string;
  deviceId?: string;
  csrfToken?: string;
}

export interface MenuData {
  statusMessage?: string;
  cards?: MenuCardWrapper[];
  firstOffsetRequest?: boolean;
  isQCLink?: boolean;
}

// ==========================================================
// Generic Card Wrapper
// ==========================================================

export interface MenuCardWrapper {
  card?: MenuOuterCard;
  groupedCard?: GroupedCard;
}

export interface MenuOuterCard {
  card?: MenuCardData;
  relevance?: Relevance;
}

export interface MenuCardData {
  "@type"?: string;
  text?: string;
  headerStyling?: HeaderStyling;
  tabs?: RestaurantTab[];
  info?: RestaurantMenuInfo;
  analytics?: Analytics;
  title?: string;

  itemCards?: ItemCard[];
  type?: string;
  categoryId?: string;
  [key: string]: unknown;
}

export interface Relevance {
  type?: string;
  sectionId?: string;
}

// ==========================================================
// Empty Object
// ==========================================================

export type EmptyObject = Record<string, never>;

// ==========================================================
// Common
// ==========================================================

// ==========================================================
// Text Widget
// ==========================================================

export interface HeaderStyling {
  textColor?: string;
  textVariant?: string;
}

// export interface TextBoxCard extends MenuCardData {
//   text?: string;
//   headerStyling?: HeaderStyling;
// }

// ==========================================================
// Restaurant Tabs
// ==========================================================

// export interface RestaurantTabCard extends MenuCardData {
//   tabs?: RestaurantTab[];
// }

export interface RestaurantTab {
  id?: string;
  title?: string;
}

// ==========================================================
// Restaurant Card
// ==========================================================

// export interface RestaurantMenuCard extends MenuCardData {
//   info?: RestaurantMenuInfo;
//   analytics?: Analytics;
// }

export interface RestaurantMenuInfo {
  id?: string;
  name?: string;
  city?: string;

  slugs?: RestaurantSlugs;

  uniqueId?: string;

  cloudinaryImageId?: string;

  locality?: string;
  areaName?: string;

  costForTwo?: string;
  costForTwoMessage?: string;

  cuisines?: string[];

  avgRating?: number;
  avgRatingString?: string;
  totalRatingsString?: string;
  totalRatings?: number;

  feeDetails?: FeeDetails;

  parentId?: string;

  sla?: SLA;

  availability?: Availability;

  aggregatedDiscountInfo?: AggregatedDiscountInfoV3;

  aggregatedDiscountInfoV2?: AggregatedDiscountInfoV3;

  badges?: EmptyObject;

  slugString?: string;

  multiOutlet?: boolean;

  isOpen?: boolean;

  labels?: RestaurantLabel[];

  logo?: string;

  type?: string;

  similarRestaurantAvailable?: string;

  nudgeBanners?: NudgeBanner[];

  headerBanner?: HeaderBanner;

  tradeCampaignHeadersV2?: TradeCampaignHeader[];

  ratingSlab?: string;

  orderabilityCommunication?: OrderabilityCommunication;

  hasBestsellerItems?: boolean;

  cartOrderabilityNudgeBanner?: CartOrderabilityNudgeBanner;

  latLong?: string;

  backgroundImageOverlayInfo?: EmptyObject;

  featuredSectionInfo?: EmptyObject;

  requestContexts?: string[];

  timingsInfo?: TimingsInfo;

  phone?: string;
}

// ==========================================================
// Slugs
// ==========================================================

export interface RestaurantSlugs {
  restaurant?: string;
  city?: string;
}

// ==========================================================
// Labels
// ==========================================================

export interface RestaurantLabel {
  title?: string;
  message?: string;
}

// ==========================================================
// Banner
// ==========================================================

export interface HeaderBanner {
  url?: string;
}

// ==========================================================
// Trade Campaign
// ==========================================================

export interface TradeCampaignHeader {
  discountType?: string;
}

// ==========================================================
// Nudge Banner
// ==========================================================

export interface NudgeBanner {
  priority?: number;

  discountInfo?: DiscountInfo;

  unlockedMessage?: string;

  minItemCount?: number;

  maxItemCount?: number;

  type?: string;

  nudgeTagInfo?: NudgeTagInfo;

  logoCtx?: EmptyObject;
}

export interface DiscountInfo {
  discountType?: string;
  value?: number;
}

export interface NudgeTagInfo {
  title?: string;
  fontName?: string;
}

// ==========================================================
// Orderability
// ==========================================================

export interface OrderabilityCommunication {
  title?: EmptyObject;
  subTitle?: EmptyObject;
  message?: EmptyObject;
  customIcon?: EmptyObject;
  commsStyling?: EmptyObject;
}

export interface CartOrderabilityNudgeBanner {
  parameters?: EmptyObject;
  presentation?: EmptyObject;
}

// ==========================================================
// Timings
// ==========================================================

export interface TimingsInfo {
  status?: string;

  message?: string;

  outletTiming?: OutletTiming;

  styleInfo?: TimingStyleInfo;
}

export interface OutletTiming {
  title?: string;

  infoList?: OutletTimingInfo[];
}

export interface OutletTimingInfo {
  title?: string;

  subtitle?: string;

  titleColor?: string;

  subtitleColor?: string;
}

export interface TimingStyleInfo {
  titleColor?: string;

  subtitleColor?: string;
}

// ==========================================================
// Grid Widget
// ==========================================================

export interface GridWidgetCard extends MenuCardData {
  layout?: GridLayout;
  id?: string;
  gridElements?: GridElements;
}

export interface GridLayout {
  rows?: number;
  columns?: number;
  horizontalScrollEnabled?: boolean;
  itemSpacing?: number;
  lineSpacing?: number;
  widgetPadding?: EmptyObject;
  containerStyle?: ContainerStyle;
}

export interface ContainerStyle {
  containerPadding?: ContainerPadding;
}

export interface ContainerPadding {
  left?: number;
  right?: number;
  bottom?: number;
}

export interface GridElements {
  infoWithStyle?: OfferInfoWithStyle;
}

// ==========================================================
// Offers
// ==========================================================

export interface OfferInfoWithStyle {
  "@type"?: string;

  offers?: Offer[];

  habitMilestoneInfo?: HabitMilestoneInfo;

  loyaltyDiscoverPresentationInfo?: LoyaltyDiscoverPresentationInfo;
}

export interface Offer {
  info?: OfferInfo;
  cta?: OfferCTA;
}

export interface OfferInfo {
  header?: string;

  offerTag?: string;

  offerTagColor?: string;

  offerIds?: string[];

  expiryTime?: string;

  couponCode?: string;

  description?: string;

  offerType?: string;

  restId?: string;

  offerLogo?: string;

  descriptionTextColor?: string;

  primaryDescription?: string;
}

export type OfferCTA = Pick<Action, "type">;

export interface HabitMilestoneInfo {
  callout?: EmptyObject;
}

export interface LoyaltyDiscoverPresentationInfo {
  logoCtx?: EmptyObject;
}

// ==========================================================
// Grouped Card
// ==========================================================

export interface GroupedCard {
  cardGroupMap?: CardGroupMap;
}

export interface CardGroupMap {
  REGULAR?: RegularGroup;
}

export interface RegularGroup {
  cards?: RegularMenuCard[];
}

export interface RegularMenuCard {
  card?: RegularOuterCard;
}

export interface RegularOuterCard {
  card?: MenuCardData;
  relevance?: Relevance;
}

// ==========================================================
// Veg Filter Widget
// ==========================================================

export interface VegFilterCard extends MenuCardData {
  badges?: EmptyObject;

  vegOnlyDetails?: VegOnlyDetails;

  offersFilter?: MenuFilter;

  topRatedFilter?: MenuFilter;

  kidsCategoryFilter?: MenuFilter;

  vegFilter?: MenuFilter;

  nonvegFilter?: MenuFilter;
}

export interface VegOnlyDetails {
  imageId?: string;

  title?: string;

  description?: string;
}

export interface MenuFilter {
  attributes?: FilterAttributes;
}

export interface FilterAttributes {
  displayText?: string;

  tooltip?: FilterTooltip;
}

export interface FilterTooltip {
  enabled?: boolean;

  displayText?: string;
}

// ==========================================================
// Item Category
// ==========================================================

// export interface ItemCategoryCard extends MenuCardData {

// }

export interface ItemCard {
  card?: DishCard;

  analytics?: Analytics;

  hideRestaurantDetails?: boolean;
}

export interface DishCard extends MenuCardData {
  info?: DishInfo;
}

// ==========================================================
// Dish
// ==========================================================

export interface DishInfo {
  id?: string;
  name?: string;
  category?: string;
  description?: string;

  imageId?: string;

  inStock?: number;

  isVeg?: number;

  price?: number;

  finalPrice?: number;

  defaultPrice?: number;

  variants?: EmptyObject;

  variantsV2?: EmptyObject;

  addons?: AddonGroup[];

  itemAttribute?: ItemAttribute;

  ribbon?: EmptyObject;

  showImage?: boolean;

  offerTags?: OfferTag[];

  itemBadge?: EmptyObject;

  badgesV2?: EmptyObject;

  itemNudgeType?: string;

  ratings?: DishRatings;

  offerIds?: string[];

  parentId?: string;

  menuFilterIds?: string[];

  priceComparisonComms?: EmptyObject;

  instrumentationMetaMap?: InstrumentationMetaMap;
}

// ==========================================================
// Addons
// ==========================================================

export interface AddonGroup {
  groupId?: string;

  groupName?: string;

  choices?: AddonChoice[];

  maxAddons?: number;

  maxFreeAddons?: number;
}

export interface AddonChoice {
  id?: string;

  name?: string;

  price?: number;

  inStock?: number;

  isVeg?: number;

  isEnabled?: number;
}

// ==========================================================
// Item Attributes
// ==========================================================

export interface ItemAttribute {
  vegClassifier?: string;
}

// ==========================================================
// Offer Tags
// ==========================================================

export interface OfferTag {
  matchText?: string;
}

// ==========================================================
// Ratings
// ==========================================================

export interface DishRatings {
  aggregatedRating?: DishAggregatedRating;

  ratingsPresentationConfig?: RatingsPresentationConfig;
}

export interface DishAggregatedRating {
  rating?: string;

  ratingCount?: string;

  ratingCountV2?: string;
}

export interface RatingsPresentationConfig {
  bgGradient?: BackgroundGradient;

  ratingIconColor?: string;

  ratingTextColor?: string;

  ratingCountTextColor?: string;

  ratingFontName?: string;

  ratingCountFontName?: string;
}

export interface BackgroundGradient {
  colours?: string[];

  gradientDirection?: string;
}

// ==========================================================
// Instrumentation
// ==========================================================

export interface InstrumentationMetaMap {
  swiggy_listing_price?: string;

  swiggy_final_price?: string;

  [key: string]: string | undefined;
}
