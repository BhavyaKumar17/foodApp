export type EmptyObject = Record<string, never>;

// ==========================================================
// Root API Response
// ==========================================================

export type ApiResponse = {
  statusMessage?: string;
  pageOffset?: PageOffset;
  cards?: CardWrapper[];
};

// ==========================================================
// Pagination
// ==========================================================

export type PageOffset = {
  nextOffset?: string;
  widgetOffset?: WidgetOffset;
};

export type WidgetOffset = {
  NewListingView_category_bar_chicletranking_TwoRows?: string;
  NewListingView_category_bar_chicletranking_TwoRows_Rendition?: string;
  Restaurant_Group_WebView_SEO_PB_Theme?: string;
  collectionV5RestaurantListWidget_SimRestoRelevance_food_seo?: string;
  inlineFacetFilter?: string;
  restaurantCountWidget?: string;

  [key: string]: string | undefined;
};

// ==========================================================
// Generic Card Structure
// ==========================================================

export type CardWrapper = {
  card?: Card;
};

export type Card = {
  card?: CardContent;
};

// ==========================================================
// Card Content
// (Many widgets share this shape.)
// ==========================================================

export type CardContent = {
  id?: string;

  header?: Header;

  title?: string;

  imageGridCards?: ImageGridCards;

  gridElements?: GridElements;

  restaurants?: RestaurantCard[];

  brands?: Brand[];

  text?: string;

  action?: Action;

  analytics?: Analytics;

  cta?: CTA;

  [key: string]: unknown;
};

// ==========================================================
// Header
// ==========================================================

export type Header = {
  title?: string;

  subtitle?: string;
};

// ==========================================================
// Grid
// ==========================================================

export type GridElements = {
  infoWithStyle?: InfoWithStyle;
};

export type InfoWithStyle = {
  restaurants?: RestaurantCard[];

  [key: string]: unknown;
};

// ==========================================================
// Image Grid
// ==========================================================

export type ImageGridCards = {
  info?: ImageGridCard[];
};

export type ImageGridCard = {
  id?: string;

  imageId?: string;

  action?: Action;

  entityType?: string;

  accessibility?: Accessibility;
  entityId?: string;
  frequencyCapping?: {};
  externalMarketing?: {};
  overlayIcon?: {};
  footerOverlay?: {
    title?: {};
    subtitle?: {};
    cta?: {};
  };
};

// ==========================================================
// Generic Action
// ==========================================================

export type Action = {
  link?: string;

  text?: string;

  type?: string;
};

// ==========================================================
// CTA
// ==========================================================

export type CTA = {
  link?: string;

  text?: string;

  type?: string;
};

// ==========================================================
// Accessibility
// ==========================================================

export type Accessibility = {
  altText?: string;

  altTextCta?: string;
};

// ==========================================================
// Analytics
// ==========================================================

export type Analytics = {
  context?: string;
};

// ==========================================================
// Brand
// ==========================================================

export type Brand = {
  text?: string;

  logo?: string;
};

// ==========================================================
// Restaurant
// ==========================================================

export type RestaurantCard = {
  info?: RestaurantInfo;
  analytics?: Analytics;
  cta?: CTA;
};

// ==========================================================
// Restaurant Information
// ==========================================================

export type RestaurantInfo = {
  id?: string;
  name?: string;
  parentId?: string;

  cloudinaryImageId?: string;

  locality?: string;
  areaName?: string;

  costForTwo?: string;
  costForTwoMessage?: string;

  cuisines?: string[];

  avgRating?: number;
  avgRatingString?: string;

  totalRatingsString?: string;

  promoted?: boolean;

  veg?: boolean;

  type?: string;

  availability?: Availability;

  badges?: Badges;

  badgesV2?: BadgesV2;

  sla?: SLA;

  aggregatedDiscountInfoV3?: AggregatedDiscountInfoV3;

  feeDetails?: FeeDetails;

  externalRatings?: ExternalRatings;

  ribbon?: Ribbon[];

  isOpen?: boolean;
};

// ==========================================================
// Availability
// ==========================================================

export type Availability = {
  opened?: boolean;

  nextCloseTime?: string;

  visibility?: boolean;

  restaurantClosedMeta?: EmptyObject;
};

// ==========================================================
// SLA
// ==========================================================

export type SLA = {
  restaurantId?: string;
  deliveryTime?: number;
  minDeliveryTime?: number;
  maxDeliveryTime?: number;

  lastMileTravel?: number;

  serviceability?: string;

  stressFactor?: number;

  rainMode?: string;

  longDistance?: string;

  zoneId?: number;

  slaString?: string;

  lastMileTravelString?: string;

  iconType?: string;
};

// ==========================================================
// Fee Details
// ==========================================================

export type FeeDetails = {
  restaurantId?: string;

  totalFee?: number;

  fees?: Fee[];
};

// ==========================================================
// Individual Fee
// ==========================================================

export type Fee = {
  name?: string;

  fee?: number;
};

// ==========================================================
// Discount
// ==========================================================

export type AggregatedDiscountInfoV3 = {
  header?: string;

  subHeader?: string;

  discountTag?: string;
};

// ==========================================================
// External Ratings
// ==========================================================

export type ExternalRatings = {
  aggregatedRating?: AggregatedRating;

  source?: string;

  sourceIconImageId?: string;
};

export type AggregatedRating = {
  rating?: string;

  ratingCount?: string;
};

// ==========================================================
// Badges
// ==========================================================

export type Badges = {
  imageBadges?: ImageBadge[];

  textExtendedBadges?: TextExtendedBadge[];
};

export type ImageBadge = {
  imageId?: string;

  description?: string;
};

// ==========================================================
// Text Badge
// ==========================================================

export type TextExtendedBadge = {
  iconId?: string;

  shortDescription?: string;

  fontColor?: string;
};

// ==========================================================
// Badges V2
// ==========================================================

export type BadgesV2 = {
  entityBadges?: EntityBadges;
};

export type EntityBadges = {
  imageBased?: ImageBasedBadge;

  textBased?: TextBasedBadge;

  textExtendedBadges?: TextExtendedBadges;
};

export type ImageBasedBadge = {
  badgeObject?: BadgeObject[];
};

export type TextBasedBadge = {
  badgeObject?: BadgeObject[];
};

export type TextExtendedBadges = {
  badgeObject?: BadgeObject[];
};

export type BadgeObject = {
  attributes?: BadgeAttributes;
};

export type BadgeAttributes = {
  description?: string;

  imageId?: string;

  iconId?: string;

  shortDescription?: string;

  fontColor?: string;
};

// ==========================================================
// Ribbon
// ==========================================================

export type Ribbon = {
  type?: string;
};

// ==========================================================
// Restaurant Collections / Categories
// ==========================================================

export type Collection = {
  id?: string;
  imageId?: string;
  action?: Action;
  entityType?: string;
  accessibility?: Accessibility;
};

// ==========================================================
// Grid Style
// ==========================================================

export type GridStyle = {
  columns?: number;
};

// ==========================================================
// Widget Style
// ==========================================================

export type WidgetStyle = {
  layoutType?: string;
};

export type Style = {
  width?: Width;
  height?: Height;
};

export type Width = {
  type?: string;
  value?: number;
};

export type Height = {
  type?: string;
  value?: number;
};

// ==========================================================
// Filter Widget
// ==========================================================

export type FilterWidget = {
  title?: string;
  filterId?: string;
  options?: FilterOption[];
};

export type FilterOption = {
  id?: string;
  title?: string;
  selected?: boolean;
};

// ==========================================================
// Sort Widget
// ==========================================================

export type SortWidget = {
  title?: string;
  options?: SortOption[];
};

export type SortOption = {
  id?: string;
  title?: string;
};

// ==========================================================
// Restaurant Count Widget
// ==========================================================

export type RestaurantCount = {
  count?: number;
  text?: string;
};

// ==========================================================
// Banner Widget
// ==========================================================

export type Banner = {
  id?: string;

  imageId?: string;

  action?: Action;

  accessibility?: Accessibility;
};

// ==========================================================
// Image Widget
// ==========================================================

export type ImageInfo = {
  imageId?: string;

  action?: Action;

  accessibility?: Accessibility;
};

// ==========================================================
// Footer
// ==========================================================

export type Footer = {
  title?: string;

  subtitle?: string;

  links?: FooterLink[];
};

export type FooterLink = {
  text?: string;

  link?: string;
};

// ==========================================================
// App Download Widget
// ==========================================================

export type AppDownload = {
  title?: string;

  androidAppImage?: string;

  iosAppImage?: string;

  androidAppLink?: string;

  iosAppLink?: string;
};

// ==========================================================
// SEO
// ==========================================================

export type SEO = {
  title?: string;

  description?: string;

  canonicalUrl?: string;
};

// ==========================================================
// Link
// ==========================================================

export type Link = {
  text?: string;

  url?: string;
};

// ==========================================================
// Generic Response Status
// ==========================================================

export type ResponseStatus = {
  statusMessage?: string;
};

// ==========================================================
// Generic Widget
// ==========================================================

export type Widget<T> = {
  id?: string;

  title?: string;

  data?: T;
};

// ==========================================================
// Generic API List
// ==========================================================

export type ApiList<T> = {
  items?: T[];
};

// ==========================================================
// Theme
// ==========================================================

export type Theme = {
  id?: string;
  name?: string;
  backgroundColor?: string;
  textColor?: string;
};

// ==========================================================
// Tracking / Analytics
// ==========================================================

export type Tracking = {
  impressionId?: string;
  clickId?: string;
  context?: string;
};

// ==========================================================
// Entity
// ==========================================================

export type Entity = {
  id?: string;
  type?: string;
};

// ==========================================================
// Icon
// ==========================================================

export type Icon = {
  imageId?: string;
  imageType?: string;
};

// ==========================================================
// Generic API Message
// ==========================================================

export type ApiMessage = {
  message?: string;
};

// ==========================================================
// Generic Pagination
// ==========================================================

export type Pagination = {
  nextOffset?: string;
  hasMore?: boolean;
};

// ==========================================================
// Generic Metadata
// ==========================================================

export type Metadata = {
  [key: string]: unknown;
};

// ==========================================================
// Generic Widget Response
// ==========================================================

export type WidgetResponse<T> = {
  title?: string;
  subtitle?: string;
  data?: T;
};

// ==========================================================
// Generic Image
// ==========================================================

export type Image = {
  imageId?: string;
};

// ==========================================================
// Generic Color
// ==========================================================

export type Color = {
  background?: string;
  foreground?: string;
};

// ==========================================================
// Generic Dimensions
// ==========================================================

export type Dimensions = {
  width?: number;
  height?: number;
};

// ==========================================================
// Generic Response
// ==========================================================

export type ApiResult<T> = {
  statusMessage?: string;
  data?: T;
};
